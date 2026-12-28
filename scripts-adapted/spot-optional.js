// Surge adaptation shim: Surge passes $argument as a string ("k=v;k=v"),
// Loon passes an object. Parse it back into an object before the original code runs.
(function(){try{if(typeof $argument==="string"&&$argument){var o={};$argument.split(/[;&]/).forEach(function(p){var i=p.indexOf("=");if(i>0)o[p.slice(0,i)]=p.slice(i+1)});globalThis.$argument=o;}}catch(e){}})();

// Replaces Loon conditional rewrites: reject_dict(200) when the matching switch is on.
(function(){
  var a=(typeof $argument==="object"&&$argument)||{};
  var url=(typeof $request!=="undefined"&&$request&&$request.url)||"";
  function on(v){return v===true||v==="true";}
  var hit=(on(a.hide_discovery_feed)&&/\/watch-feed-entrypoints\/v\d\/discovery-from-seed/.test(url))
    ||(on(a.hide_membership_info)&&/\/pam-view-service\//.test(url))
    ||(on(a.hide_ai_dj)&&url.indexOf("37i9dQZF1EYkqdzj48dyYq")!==-1);
  if(hit){$done({response:{status:200,headers:{"Content-Type":"application/json"},body:"{}"}});}
  else{$done({});}
})();
