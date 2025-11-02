// import { createUser } from '../handlers/userHandler.js';
// // import { validationResult } from 'express-validator';

// const createUserController = async (req, res) => {
  
//   try {
   
//     const { username, email, password, fullName } = req.body;

//     // with data from reg.body we are creating a new user and calling createUser function from userHandler
//     const user = await createUser({ username, email, password, fullName });

//     // On successful registration, redirect to login
//     res.redirect('/login'); 
//   } catch (error) { //if there is other errors like duplicate username/email from createuser function

//     const message = error.message || 'Registration failed';

//     // Render the registration page with the error message and form data
//     return res.render('register', {
//       title:'Register',
//       errors: { general: message },  // Pass a general error for username/email duplication and user variable general to differentiate it from validation errors
//       formData: req.body  // Send the form data back to the template
//     });
//   }
// };

// export default {
//   createUserController,
// };


//the above code was changed because it was not showing error message for duplicate username/email in the register page

import { createUser } from '../handlers/userHandler.js';
import { validationResult } from 'express-validator';

const createUserController = async (req, res) => {
  const errors = validationResult(req);

  // If express-validator has errors
  if (!errors.isEmpty()) {
    const validationErrors = {};
    errors.array().forEach(err => {
      validationErrors[err.path] = err.msg;
    });

    return res.status(400).render('register', {
      title: 'Register',
      errors: validationErrors,   // This enables inline field errors
      formData: req.body
    });
  }

  try {
    const { username, email, password, fullName } = req.body;

    const user = await createUser({ username, email, password, fullName });

    res.redirect('/login');
  } catch (error) {
    const message = error.message || 'Registration failed';

    // Duplicate username/email errors go here
    const duplicateErrors = {};
    if (message.includes('Username')) {
      duplicateErrors.username = message;
    } else if (message.includes('Email')) {
      duplicateErrors.email = message;
    } else {
      duplicateErrors.general = message;
    }

    return res.status(400).render('register', {
      title: 'Register',
      errors: duplicateErrors,
      formData: req.body
    });
  }
};

export default {
  createUserController,
};
