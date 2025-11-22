onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
  };
  
  setTimeout(() => {
    document.querySelector("#loveText").style.opacity = "1";
}, 4500); // çiçekler bittikten sonra yazı gelir
