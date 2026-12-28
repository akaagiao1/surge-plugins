
// Replaces Loon reject_video(200) for the YouTube app initplayback POST.
// Surge has no blank-video mock; an empty 200 is returned instead (unverified on device).
(function(){
  var r=(typeof $request!=="undefined"&&$request)||{};
  var ua=(r.headers&&(r.headers["User-Agent"]||r.headers["user-agent"]))||"";
  if(r.method==="POST"&&/(?:^|\s)com\.google\.ios\.youtube\//i.test(ua)){
    $done({response:{status:200,headers:{"Content-Type":"video/mp4","Content-Length":"0"},body:""}});
  }else{$done({});}
})();
