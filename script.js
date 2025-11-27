const reels = [
  {
    ismuted : true,
    username: "travel_with_ara",
    likeCount: 15400,
    commentCount: 320,
    caption: "Sunsets hit different when you worked hard for the view",
    video: "video1.mp4",
    userProfile: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
    shareCount: 210,
    isFollowed: false,
    isLiked: false
  },
  {
    ismuted : true,
    username: "fitbykiran",
    likeCount: 9800,
    commentCount: 190,
    caption: "5 min morning workout that changed my energy",
    video: "video2.mp4",
   userProfile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    shareCount: 140,
    isFollowed: true,
    isLiked: true
  },
  {
    ismuted : true,
    username: "foodie_rishi",
    likeCount: 22700,
    commentCount: 410,
    caption: "This street sandwich is worth every rupee",
    video: "video3.mp4",
    userProfile: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7",
    shareCount: 350,
    isFollowed: false,
    isLiked: false
  },
  {
    ismuted : true,
    username: "techinsider",
    likeCount: 5400,
    commentCount: 120,
    caption: "AI tools that will save you hours this week",
    video: "video4.mp4",
   userProfile: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    shareCount: 80,
    isFollowed: true,
    isLiked: true
  },
  {
    ismuted : true,
    username: "dancevibes",
    likeCount: 31000,
    commentCount: 670,
    caption: "Try this choreo with your best friend",
    video: "video5.mp4",
     userProfile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    shareCount: 600,
    isFollowed: false,
    isLiked: true
  },
  {
    ismuted : true,
    username: "codingwithria",
    likeCount: 2500,
    commentCount: 60,
    caption: "One JavaScript trick nobody tells beginners",
    video: "video6.mp4",
     userProfile: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    shareCount: 30,
    isFollowed: true,
    isLiked: false
  },
  {
    ismuted : true,
    username: "nature_frame",
    likeCount: 18400,
    commentCount: 250,
    caption: "Rainy days and peaceful forests",
    video: "video7.mp4",
    userProfile: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    shareCount: 150,
    isFollowed: false,
    isLiked: true
  },
  {
    ismuted : true,
    username: "carjunkie",
    likeCount: 7600,
    commentCount: 135,
    caption: "POV you hear a V8 at 3 AM",
    video: "video8.mp4",
   userProfile: "https://images.unsplash.com/photo-1552058544-f2b08422138a",
    shareCount: 100,
    isFollowed: true,
    isLiked: false
  },
  {
    ismuted : true,
    username: "dailyquotes",
    likeCount: 12900,
    commentCount: 290,
    caption: "Small steps every day still count",
    video: "video9.mp4",
    userProfile: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39",
    shareCount: 190,
    isFollowed: false,
    isLiked: true
  },
  {
    ismuted : true,
    username: "musicbytara",
    likeCount: 20500,
    commentCount: 410,
    caption: "Wrote this song at 2 AM hope you feel it",
    video: "video10.mp4",
    userProfile: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    shareCount: 300,
    isFollowed: true,
    isLiked: true
  }
];
let allReels = document.querySelector('.all-reels')

function addData(){
  let sum = ''
reels.forEach(function(elem,idx){
   sum = sum + `<div class="reel">
          <video autoplay loop ${elem.ismuted?'muted':''} src="${elem.video}"></video>
          <div class="mute" id =${idx}>
          ${elem.ismuted?'<i class="ri-volume-mute-fill"></i>':'<i class="ri-volume-up-line"></i>'}
          </div>
          <div class="bottom">
            <div class="user">
              <img src="${elem.userProfile}" alt="">
              <h3>${elem.username}</h3>
              <button id =${idx} class ="follow">${elem.isFollowed?'Follow  ':'Unfollow'}</button>
            </div>
            <h3>${elem.caption}</h3>
          </div>
          <div class="right">
            <div id =${idx} class="like">
              <h4 class="like-icon">${elem.isLiked?'<i class="ri-heart-3-fill love"></i>':'<i class="ri-heart-line"></i>'}</h4>
              <h6>${elem.likeCount}</h6>
            </div>
            <div class="comment">
              <h4 class="comment-icon"><i class="ri-chat-1-line"></i></h4>
              <h6>${elem.commentCount}</h6>
            </div>
             <div class="share">
              <h4 class="share-icon"><i class="ri-share-forward-line"></i></h4>
              <h6>${elem.shareCount}</h6>
            </div>
            <div class="menu">
              <h4 class="menue-icon"><i class="ri-more-2-fill"></i></h4>
            </div>
            
           
          </div>
        </div>`
    
 
})


allReels.innerHTML = sum
}

addData()



allReels.addEventListener('click',function(dets){
 if(dets.target.className =='like'){
    if(!reels[dets.target.id].isLiked){
      reels[dets.target.id].likeCount++
     reels[dets.target.id].isLiked = true
    }else{
      reels[dets.target.id].likeCount--
     reels[dets.target.id].isLiked = false
    }
    addData()
  }
  if(dets.target.className =='follow'){
    if(!reels[dets.target.id].isFollowed){
      reels[dets.target.id].isFollowed = true
    }else{
      reels[dets.target.id].isFollowed = false
    }
    addData()
  }

  if(dets.target.className =='mute'){
    if(!reels[dets.target.id].ismuted){
      reels[dets.target.id].ismuted = true
    }else{
      reels[dets.target.id].ismuted = false
    }
    addData()
  }
})