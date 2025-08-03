const Commentmodel = require('../model/commentModel');
const Postmodel = require('../model/postModel');

const HomePage = (req, res) => {
  Postmodel.find()
    .populate({
      path: 'commentId',
      options: { sort: { createdAt: 1 } }
    })
    .then(posts => res.json({ posts }))   // send posts as JSON
    .catch(err => res.status(500).json({ error: err.message }));
};

const savePost = (req, res) => {
  const newpost = new Postmodel(req.body);
  newpost.save()
    .then(post => res.json(post))  // send new post as JSON
    .catch(err => res.status(500).json({ error: err.message }));
};

const saveComment = (req, res) => {
  const Id = req.params.postid;
  const newComment = new Commentmodel(req.body);
  newComment.save()
    .then(comment => {
      Postmodel.findById(Id)
        .then(post => {
          if (!post) return res.status(404).json({ error: 'Post not found' });
          post.commentId.push(comment._id);
          post.save()
            .then(() => res.json(comment))  // send new comment as JSON
            .catch(err => res.status(500).json({ error: err.message }));
        })
        .catch(err => res.status(500).json({ error: err.message }));
    })
    .catch(err => res.status(500).json({ error: err.message }));
};

module.exports = {
  HomePage,
  savePost,
  saveComment
};



//original one
// const Commentmodel = require('../model/commentModel');
// const Postmodel = require('../model/postModel');

// const HomePage = (req, res)=>{
    
//     Postmodel.find()
//     .populate({
//         path: 'commentId',
//         options: { sort: { createdAt: 1 } } 
//     })
//     .then(Data => {
//         res.render('Home', { posts: Data });
//     })
//     .catch(err => console.log(err));

// }


// const savePost = (req,res )=>{
//     const newpost = new Postmodel(req.body)
//     newpost.save()
//     .then(()=> {res.redirect('/')})
//     .catch(err => console.log(err))
// }

// const saveComment = (req,res )=>{
    
//     const Id=req.params.postid
//     const newComment = new Commentmodel(req.body)
//     newComment.save()
//     .then((comment) =>{
//         Postmodel.findById(Id)
//         .then(post =>{
//             post.commentId.push(comment._id)
//             post.save()
//             .then(()=> res.redirect('/'))
//         })
//     } )
//     .catch(err => console.log(err))
// }


// module.exports ={
//     HomePage,
//     savePost,
//     saveComment
// }