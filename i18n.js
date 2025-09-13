// Full dictionaries go here (from assistant's previous message)
// Example skeleton:
const i18n = {
  en:{title:"Rediscover ATK SPD Calculator", buffs:"Base & Buffs", guild:"Guild", creator:"Creator"},
  ko:{title:"재발견 공격 속도 계산기", buffs:"기본 & 버프", guild:"길드", creator:"제작자"}
  // … full dictionary as given before …
};

function applyLang(lang){
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.getAttribute("data-i18n");
    if(i18n[lang] && i18n[lang][key]) el.textContent=i18n[lang][key];
  });
}
document.getElementById("langSwitcher").addEventListener("change", e=>applyLang(e.target.value));
applyLang("en");
