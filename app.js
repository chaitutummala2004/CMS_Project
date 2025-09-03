const express = require('express')
const app = express()
const path = require('path')
const url = require('url')
const session = require('express-session')
const mongoose = require('mongoose')
const favicon = require('serve-favicon');
//routers
const indexRoute = require('./routes/index')
const userRoute = require('./routes/mongoDB/user')
const subscribeRoute = require('./routes/subscribe')

const dataRoute = require('./routes/data');
const menuRoute = require('./routes/menu');
const orderRoute = require('./routes/my-orders');
// const supportRoute = require('./routes/support');


//template engine
app.set('view engine', 'pug')
app.set('views', path.join(__dirname, 'views'));

//static files
app.use(express.static(path.join(__dirname, 'public')))

//json
app.use(express.json())
app.use(favicon(path.join(__dirname, 'public', 'favicon.ico')));
app.use('/data', express.static(path.join(__dirname, 'data')));
//url encoded for post requests
app.use(express.urlencoded({ extended: true }))
app.use('/menu', menuRoute);
 app.use('/my-orders', orderRoute);
// app.use('/support', supportRoute);

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/smart_canteen')
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('Failed to connect to MongoDB', err));

// Session management
app.use(session({
  secret: 'your_secret_key', // Change this to a secure secret
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // Set to true if using HTTPS
}));

//routing
app.get('/', indexRoute)
app.use('/user', userRoute)
app.post('/subscribe', subscribeRoute)

app.use('/data', dataRoute)

// Middleware - Static pages
app.use((req, res, next) => {
  try {
    const page = url.parse(req.url, true).pathname.substring(1);
    res.render(page, { userId: req.session.userId });
  } catch (error) {
    // Logging the error to console for debugging
    console.error(`Rendering error for path ${req.url}:`, error);
    next(); // Forward to the error handler
  }
});

//middleware - error handling
app.use((err, req, res, next) => {
  console.error('Error caught in middleware:', err); // Log the entire error object
  const statusCode = err.status || 500;
  res.status(statusCode).render('error', {
      title: `Error ${statusCode}`,
      statusCode: statusCode,
      message: err.message || 'Something went wrong. Please try again later.'
  });
});

const port = 7000
app.listen(port, ()=>{
  console.log(`Server is running @ http://localhost:${port}`)
})
