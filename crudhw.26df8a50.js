const e=()=>fetch("http://localhost:5000/students").then(e=>e.json());let t=document.querySelector(".renderedData"),n=document.getElementById("get-students-btn"),l=document.getElementById("add-student-form"),o=l.querySelectorAll("input"),d=()=>{e().then(e=>{t.innerHTML=e.map(e=>`<tr>
                        <th>${e.id}</th>
                        <th>${e.name}</th>
                        <th>${e.age}</th>
                        <th>${e.course}</th>
                        <th>${e.skills}</th>
                        <th>${e.email}</th>
                        <th>${e.isEnrolled?"enrolled":"not enrolled"}</th>
                    </tr>`).join("")})};function e(){}n.addEventListener("click",d),l.addEventListener("submit",e=>{e.preventDefault(),console.log(l.children);let n=[];o.forEach(e=>{e.value="",console.log(e),n.push(e.value)}),[].push({name:n[0],age:n[1],course:n[2],skills:n[3],email:n[4]}),t.insertAdjacentHTML("beforeend",""),d()});
//# sourceMappingURL=crudhw.26df8a50.js.map
