// ---- canción (reproductor oficial de YouTube) ----
let player,quiere=false;
window.onYouTubeIframeAPIReady=()=>{player=new YT.Player('yt',{videoId:'nt048SnH3B8',playerVars:{playsinline:1,rel:0},events:{onReady:()=>{if(quiere)player.playVideo()},onStateChange:e=>{if(e.data===0)player.playVideo()}}})};
$('entrar').onclick=()=>{quiere=true;if(player&&player.playVideo)player.playVideo();$('entrada').hidden=true;scrollTo(0,0)};
const api=document.createElement('script');api.src='https://www.youtube.com/iframe_api';document.head.appendChild(api);
