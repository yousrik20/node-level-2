const express = require("express");
const router = express.Router();
const AuthUser=require('../models/authUserSchema');
const userController = require("../controllers/userController");



// Level 2
router.get('/',(req,res)=>{
    res.render("welcome")
});
router.get('/login',(req,res)=>{
    res.render("auth/login")
});

router.get('/signup',(req,res)=>{
    res.render("auth/signup")
});

router.post('/signup',async (req,res)=>{
    console.log(req.body);
    // New Version in JS 2017
    try {
    const result=await AuthUser.create(req.body);
    console.log(result);
    
    } catch (error) {
        console.log(error);        
    }
    

    // Old Version
    // AuthUser.create(req.body).then((result) => {  
    //     console.log(result);
    // }).catch((err)=>{
    //     console.log(err)
    // })
});

// Level 1
// GET Requst

router.get("/home", userController.user_index_get);

router.get("/edit/:id", userController.user_edit_get);

router.get("/view/:id", userController.user_view_get);

router.post("/search", userController.user_search_post);

// DELETE Request
router.delete("/edit/:id", userController.user_delete);

// PUT Requst
router.put("/edit/:id", userController.user_put);

module.exports = router;