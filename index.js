import{S as d,a as f,i}from"./assets/vendor-BvYRDUo2.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&a(n)}).observe(document,{childList:!0,subtree:!0});function t(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(e){if(e.ep)return;e.ep=!0;const r=t(e);fetch(e.href,r)}})();const l=document.querySelector(".gallery"),u=document.querySelector(".loader"),p=new d(".gallery a",{captionsData:"alt",captionDelay:250});function m(s){const o=s.map(t=>`
      <li class="gallery-item">

        <a href="${t.largeImageURL}">

          <img
            src="${t.webformatURL}"
            alt="${t.tags}"
          >

          <div class="info">

            <p>
              <b>Likes</b>
              ${t.likes}
            </p>

            <p>
              <b>Views</b>
              ${t.views}
            </p>

            <p>
              <b>Comments</b>
              ${t.comments}
            </p>

            <p>
              <b>Downloads</b>
              ${t.downloads}
            </p>

          </div>

        </a>

      </li>
    `).join("");l.insertAdjacentHTML("beforeend",o),p.refresh()}function h(){l.innerHTML=""}function y(){u.classList.remove("hidden")}function g(){u.classList.add("hidden")}const b="56851300-c491d43abc7e67be9ecfe50b0";function L(s){return f.get("https://pixabay.com/api/",{params:{key:b,q:s,image_type:"photo",orientation:"horizontal",safesearch:!0}}).then(o=>o.data)}const c=document.querySelector(".form");c.addEventListener("submit",s=>{s.preventDefault();const o=s.target.elements["search-text"].value.trim();if(o===""){i.warning({message:"Please enter a search query!",position:"topRight"});return}h(),y(),L(o).then(t=>{if(t.hits.length===0){i.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}m(t.hits)}).catch(()=>{i.error({message:"Something went wrong!",position:"topRight"})}).finally(()=>{g()}),c.reset()});
//# sourceMappingURL=index.js.map
