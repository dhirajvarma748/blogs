const express=require('express')
const morgan=require('morgan')

const app=express();
app.set('view engine','ejs')


app.listen(3000);

app.use(express.static('public'))


app.use(morgan('tiny'))



app.get('/',(req,res)=>{
 const blogs=[
    {title:"yoshi finds eggs",snippet:'Lorem ipsum dolor sit amet consectetur'},
    {title:'Mario finds stars',snippet:'Lorem ipsum dolor sit amet consectetur'},
    {title:'how to defeat bowser',snippet:'Lorem ipsum dolor sit amet consectetur'},
 ];
 res.render('index',{title:'Home',blogs});
});
app.get('/about',(req,res)=>{
 res.render('about',{title:'about'})
});
app.get('/blogs/create',(req,res)=>{
    res.render('create',{title:'craete a new blog'})
})

app.use((req,res)=>{
   res.render('404',{title:'404'})
})
