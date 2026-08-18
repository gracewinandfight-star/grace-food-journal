(() => {
  "use strict";

  const STORAGE_KEY = "grace-food-journal-recipes-v1";
  const categories = [
    { name: "全部", icon: "✦" },
    { name: "荤菜", icon: "🍖", subs: ["禽肉", "猪肉", "牛羊肉", "水产海鲜", "蛋类"] },
    { name: "素菜", icon: "🥬", subs: ["叶菜", "根茎", "菌菇", "豆制品", "瓜果"] },
    { name: "主食", icon: "🍚", subs: ["米饭", "面食", "杂粮", "饺子馄饨"] },
    { name: "汤羹", icon: "🥣", subs: ["清汤", "浓汤", "甜羹"] },
    { name: "早餐", icon: "🍳", subs: ["快手早餐", "烘焙", "酸奶碗"] },
    { name: "甜品饮品", icon: "🍰", subs: ["低糖甜品", "烘焙甜点", "饮品"] },
    { name: "小吃配菜", icon: "🥟", subs: ["凉菜", "蘸料酱汁", "零食小吃"] }
  ];

  const demoRecipes = [
    { id:"demo-1",title:"番茄炖牛腩",summary:"酸甜浓郁，慢炖出一锅柔软入味。",category:"荤菜",subcategory:"牛羊肉",tags:["下饭","炖菜","周末"],ingredients:["牛腩 500g","番茄 400g","洋葱 100g","胡萝卜 150g"],steps:["牛腩冷水下锅焯净血沫。","番茄与洋葱炒软出汁。","加入牛腩和热水，小火炖 70 分钟。","放胡萝卜再炖 20 分钟，调味收汁。"],minutes:110,servings:4,calories:486,protein:35,carbs:19,fat:28,fiber:4,createdAt:"2026-08-12T10:30:00Z",emoji:"🍅",accent:"coral",isDemo:true },
    { id:"demo-2",title:"山药香菇蒸鸡腿",summary:"少油蒸制，鸡肉鲜嫩，山药吸满汤汁。",category:"荤菜",subcategory:"禽肉",tags:["高蛋白","蒸菜","减脂友好"],ingredients:["去皮鸡腿肉 300g","山药 250g","香菇 100g"],steps:["鸡腿肉切块，加少量生抽和胡椒腌 15 分钟。","山药、香菇铺盘，放上鸡腿。","水开后蒸 22 分钟，撒葱花。"],minutes:40,servings:2,calories:398,protein:37,carbs:31,fat:14,fiber:5,createdAt:"2026-08-09T08:10:00Z",emoji:"🍗",accent:"gold",isDemo:true },
    { id:"demo-3",title:"蒜蓉西兰花",summary:"五分钟出锅，脆嫩清爽的万能配菜。",category:"素菜",subcategory:"叶菜",tags:["快手","高纤维","低卡"],ingredients:["西兰花 350g","大蒜 15g","橄榄油 8g"],steps:["西兰花盐水浸泡后切小朵。","沸水加少量盐，焯 60 秒。","蒜末用少量油炒香，放西兰花翻匀。"],minutes:12,servings:2,calories:128,protein:7,carbs:15,fat:6,fiber:7,createdAt:"2026-08-06T11:20:00Z",emoji:"🥦",accent:"green",isDemo:true },
    { id:"demo-4",title:"菌菇烧豆腐",summary:"植物蛋白与菌菇鲜味的温柔组合。",category:"素菜",subcategory:"豆制品",tags:["植物蛋白","一锅出","家常"],ingredients:["北豆腐 300g","香菇 120g","口蘑 150g","青椒 80g"],steps:["豆腐切厚片煎至两面金黄。","菌菇炒至微微出水。","加入豆腐和调味汁焖 8 分钟。"],minutes:25,servings:2,calories:286,protein:21,carbs:20,fat:15,fiber:5,createdAt:"2026-08-02T09:00:00Z",emoji:"🍄",accent:"mushroom",isDemo:true },
    { id:"demo-5",title:"三文鱼糙米碗",summary:"颜色丰富的一碗，蛋白质与好脂肪都在线。",category:"主食",subcategory:"米饭",tags:["一人食","均衡","工作日"],ingredients:["三文鱼 120g","熟糙米 150g","牛油果 50g","黄瓜 100g"],steps:["三文鱼少盐煎熟。","糙米饭装碗，铺上切片蔬菜。","放三文鱼，挤柠檬汁即可。"],minutes:25,servings:1,calories:568,protein:34,carbs:57,fat:23,fiber:8,createdAt:"2026-07-28T12:00:00Z",emoji:"🍣",accent:"blue",isDemo:true },
    { id:"demo-6",title:"莓果燕麦酸奶碗",summary:"不用开火的明亮早餐，饱腹又轻盈。",category:"早餐",subcategory:"酸奶碗",tags:["早餐","高纤维","十分钟"],ingredients:["无糖希腊酸奶 180g","燕麦 40g","蓝莓 80g","香蕉 60g","坚果 10g"],steps:["酸奶铺在碗底。","依次放入燕麦、水果和坚果。","静置 5 分钟后食用。"],minutes:8,servings:1,calories:384,protein:22,carbs:52,fat:11,fiber:8,createdAt:"2026-07-22T07:20:00Z",emoji:"🫐",accent:"berry",isDemo:true }
  ];

  const foodDB = {
    "鸡胸肉":[165,31,0,3.6,0],"去皮鸡腿肉":[160,25,0,6.5,0],"鸡腿肉":[181,24,0,9,0],"牛腩":[283,24,0,20,0],"牛肉":[250,26,0,15,0],"猪里脊":[143,26,0,3.5,0],"三文鱼":[208,20,0,13,0],"虾仁":[99,24,.2,.3,0],"鸡蛋":[143,13,1.1,9.5,0],
    "北豆腐":[116,12,3,7,1],"豆腐":[84,8,3,5,1],"无糖希腊酸奶":[73,10,4,2,0],"酸奶":[72,4,10,2,0],"熟糙米":[112,2.6,23,.9,1.8],"糙米":[370,8,77,3,3.5],"熟米饭":[116,2.6,25.6,.3,.3],"米饭":[116,2.6,25.6,.3,.3],"燕麦":[379,13,68,6.5,10],"面条":[138,4.5,25,2.1,1.2],"红薯":[86,1.6,20,.1,3],
    "番茄":[18,.9,3.9,.2,1.2],"西兰花":[34,2.8,7,.4,2.6],"胡萝卜":[41,.9,10,.2,2.8],"黄瓜":[15,.7,3.6,.1,.5],"山药":[57,1.9,12,.2,.8],"洋葱":[40,1.1,9.3,.1,1.7],"香菇":[34,2.2,6.8,.5,2.5],"口蘑":[22,3.1,3.3,.3,1],"青椒":[22,1,5.4,.2,1.7],"菠菜":[23,2.9,3.6,.4,2.2],
    "香蕉":[89,1.1,23,.3,2.6],"蓝莓":[57,.7,14,.3,2.4],"苹果":[52,.3,14,.2,2.4],"牛油果":[160,2,8.5,14.7,6.7],"坚果":[607,20,21,54,7],"橄榄油":[884,0,0,100,0],"食用油":[884,0,0,100,0],"大蒜":[149,6.4,33,.5,2.1]
  };

  let personalRecipes = loadRecipes();
  let activeCategory = "全部";
  let searchQuery = "";
  let currentPlan = null;
  let planDay = 0;

  const $ = (selector, root = document) => root.querySelector(selector);
  const allRecipes = () => [...personalRecipes, ...demoRecipes];
  const esc = value => String(value ?? "").replace(/[&<>'"]/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[char]));
  const formatDate = value => new Intl.DateTimeFormat("zh-CN", {year:"numeric",month:"long",day:"numeric"}).format(new Date(value));

  function loadRecipes() {
    try { const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); return Array.isArray(parsed) ? parsed : []; }
    catch { return []; }
  }

  function saveRecipes() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(personalRecipes));
  }

  function toast(message) {
    const node = $("#toast"); node.textContent = message; node.classList.add("show");
    clearTimeout(toast.timer); toast.timer = setTimeout(() => node.classList.remove("show"), 2400);
  }

  function estimateNutrition(lines, servings) {
    const total = {calories:0,protein:0,carbs:0,fat:0,fiber:0,matched:0};
    const keys = Object.keys(foodDB).sort((a,b) => b.length - a.length);
    lines.forEach(line => {
      const key = keys.find(name => line.includes(name));
      const amount = line.match(/(\d+(?:\.\d+)?)\s*(kg|千克|g|克)/i);
      if (!key || !amount) return;
      const grams = Number(amount[1]) * (/kg|千克/i.test(amount[2]) ? 1000 : 1);
      const [cal,p,c,f,fib] = foodDB[key];
      total.calories += cal*grams/100; total.protein += p*grams/100; total.carbs += c*grams/100; total.fat += f*grams/100; total.fiber += fib*grams/100; total.matched++;
    });
    const divisor = Math.max(1, Number(servings) || 1);
    return {calories:Math.round(total.calories/divisor),protein:Math.round(total.protein/divisor),carbs:Math.round(total.carbs/divisor),fat:Math.round(total.fat/divisor),fiber:Math.round(total.fiber/divisor),matched:total.matched};
  }

  function renderCategories() {
    $("#category-strip").innerHTML = categories.map(cat => `<button class="${activeCategory === cat.name ? "active" : ""}" data-category="${esc(cat.name)}"><span>${cat.icon}</span>${esc(cat.name)}</button>`).join("");
  }

  function renderRecipes() {
    const normalized = searchQuery.trim().toLowerCase();
    const filtered = allRecipes().filter(recipe => (activeCategory === "全部" || recipe.category === activeCategory) && (!normalized || [recipe.title,recipe.summary,recipe.category,recipe.subcategory,...recipe.tags,...recipe.ingredients].join(" ").toLowerCase().includes(normalized)));
    $("#private-count").textContent = personalRecipes.length;
    $("#section-title").textContent = activeCategory === "全部" ? "最近记录" : activeCategory;
    $("#section-subtitle").textContent = searchQuery ? `“${searchQuery}” 的搜索结果` : "从最近收藏的味道开始翻阅";
    $("#result-count").textContent = `${filtered.length} 道菜`;
    $("#recipe-grid").innerHTML = filtered.map(recipeCard).join("");
    $("#recipe-grid").hidden = filtered.length === 0;
    $("#empty-state").hidden = filtered.length !== 0;
    renderCategories();
  }

  function recipeCard(recipe) {
    const imageStyle = recipe.imageUrl ? `style="background-image:url('${esc(recipe.imageUrl)}')"` : "";
    return `<button class="recipe-card" data-recipe-id="${esc(recipe.id)}" aria-label="查看${esc(recipe.title)}"><div class="recipe-image ${esc(recipe.accent || "coral")}" ${imageStyle}>${recipe.imageUrl ? "" : `<span>${esc(recipe.emoji || "🍽️")}</span>`}<small>${recipe.isDemo ? "体验样例" : esc(recipe.subcategory)}</small><div class="time-chip">◷ ${esc(recipe.minutes)} 分钟</div></div><div class="recipe-card-body"><div class="card-kicker"><span>${esc(recipe.category)} · ${esc(recipe.subcategory)}</span><span>${esc(recipe.calories)} kcal</span></div><h3>${esc(recipe.title)}</h3><p>${esc(recipe.summary)}</p><div class="tag-row">${recipe.tags.slice(0,3).map(tag => `<span>#${esc(tag)}</span>`).join("")}</div></div></button>`;
  }

  function openDetail(id) {
    const recipe = allRecipes().find(item => String(item.id) === String(id));
    if (!recipe) return;
    const imageStyle = recipe.imageUrl ? `style="background-image:url('${esc(recipe.imageUrl)}')"` : "";
    $("#detail-root").innerHTML = `<div class="modal-backdrop" id="detail-modal"><article class="detail-modal"><button class="modal-close" data-action="close-detail">×</button><div class="detail-hero ${esc(recipe.accent || "coral")}" ${imageStyle}>${recipe.imageUrl ? "" : `<span>${esc(recipe.emoji || "🍽️")}</span>`}<div><small>${esc(recipe.category)} · ${esc(recipe.subcategory)}</small><h2>${esc(recipe.title)}</h2><p>${esc(recipe.summary)}</p></div></div><div class="detail-content"><div class="detail-meta"><span>◷ ${esc(recipe.minutes)} 分钟</span><span>♙ ${esc(recipe.servings)} 人份</span><span>上传于 ${formatDate(recipe.createdAt)}</span>${recipe.isDemo ? "<span>体验样例</span>" : `<button class="danger-link" data-delete-id="${esc(recipe.id)}">删除此菜谱</button>`}</div><div class="macro-row"><span><b>${esc(recipe.calories)}</b> kcal</span><span>蛋白质 <b>${esc(recipe.protein)}g</b></span><span>碳水 <b>${esc(recipe.carbs)}g</b></span><span>脂肪 <b>${esc(recipe.fat)}g</b></span></div><div class="detail-columns"><section><h3>食材清单</h3><ul>${recipe.ingredients.map(v => `<li><span>✓</span>${esc(v)}</li>`).join("")}</ul></section><section><h3>做法步骤</h3><ol>${recipe.steps.map((v,i) => `<li><b>${String(i+1).padStart(2,"0")}</b><p>${esc(v)}</p></li>`).join("")}</ol></section></div><div class="nutrition-note">营养值按每份估算，实际结果会因品牌、可食部与烹调方式不同而变化。</div></div></article></div>`;
    document.body.style.overflow = "hidden";
  }

  function closeDetail() { $("#detail-root").innerHTML = ""; document.body.style.overflow = ""; }

  function openModal(id) { $(id).hidden = false; document.body.style.overflow = "hidden"; }
  function closeModal(node) { node.closest(".modal-backdrop").hidden = true; document.body.style.overflow = ""; }

  function updateSubcategories() {
    const category = $("#category-select").value;
    const match = categories.find(item => item.name === category);
    $("#subcategory-select").innerHTML = (match?.subs || ["其他"]).map(sub => `<option>${esc(sub)}</option>`).join("");
  }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(file); });
  }

  async function submitRecipe(event) {
    event.preventDefault();
    const form = event.currentTarget, fd = new FormData(form), status = $("#upload-status");
    const ingredients = String(fd.get("ingredients") || "").split("\n").map(v => v.trim()).filter(Boolean);
    const steps = String(fd.get("steps") || "").split("\n").map(v => v.trim()).filter(Boolean);
    const tags = String(fd.get("tags") || "").split(/[，,]/).map(v => v.trim()).filter(Boolean);
    const nutrition = estimateNutrition(ingredients, fd.get("servings"));
    const image = fd.get("image");
    status.textContent = "正在保存…";
    try {
      if (image && image.size > 1.2 * 1024 * 1024) throw new Error("图片超过 1.2MB，请压缩后再上传。");
      const imageUrl = image && image.size ? await fileToDataUrl(image) : "";
      const recipe = {id:`local-${Date.now()}`,title:String(fd.get("title")),summary:String(fd.get("summary")),category:String(fd.get("category")),subcategory:String(fd.get("subcategory")),tags,ingredients,steps,minutes:Number(fd.get("minutes")),servings:Number(fd.get("servings")),...nutrition,createdAt:new Date().toISOString(),imageUrl,accent:["coral","gold","green","mushroom","blue","berry"][personalRecipes.length%6],emoji:"🍽️",isDemo:false};
      delete recipe.matched;
      personalRecipes.unshift(recipe); saveRecipes(); renderRecipes(); form.reset(); updateSubcategories();
      status.textContent = `已保存。识别了 ${nutrition.matched}/${ingredients.length} 项带克数的食材。`;
      setTimeout(() => { $("#upload-modal").hidden = true; document.body.style.overflow = ""; status.textContent = ""; }, 900);
    } catch (error) { status.textContent = error.message || "保存失败，请稍后再试。"; }
  }

  function calculatePlan(event) {
    event.preventDefault(); const fd = new FormData(event.currentTarget);
    const sex=String(fd.get("sex")),age=Number(fd.get("age")),height=Number(fd.get("height")),weight=Number(fd.get("weight")),target=Number(fd.get("target")),days=Number(fd.get("days")),activity=Number(fd.get("activity"));
    if (!age || !height || !weight || !target || !days || target >= weight) {
      $("#plan-result").innerHTML = `<div class="plan-placeholder"><span>!</span><h3>还差一点信息</h3><p>请填写完整信息，且目标体重需低于当前体重。</p></div>`; return;
    }
    const bmr=10*weight+6.25*height-5*age+(sex==="female"?-161:5),tdee=bmr*activity,requested=(weight-target)*7700/days,maxSafe=weight*.01*7700/7,floor=sex==="female"?1200:1500,deficit=Math.min(requested,maxSafe,tdee*.25),calories=Math.max(floor,Math.round(tdee-deficit));
    const protein=Math.round(Math.min(weight,target*1.15)*1.6),fat=Math.round(calories*.27/9),carbs=Math.max(0,Math.round((calories-protein*4-fat*9)/4)),safeDays=Math.ceil((weight-target)*7700/Math.max(1,tdee-calories));
    currentPlan={calories,protein,carbs,fat,fiber:calories<1800?25:30,weeks:Math.ceil(safeDays/7),warning:requested>maxSafe||tdee-requested<floor?`你设定的期限偏激进。已调整为更温和的方案，预计约 ${Math.ceil(safeDays/7)} 周。`:"你的目标处于温和减重范围，可每 2–4 周根据体重趋势调整。"};
    planDay = 0; renderPlan();
  }

  function selectMeals() {
    const pool = [...allRecipes()].sort((a,b) => String(a.id).localeCompare(String(b.id))), used = new Set(), ratios=[.25,.38,.37], labels=["早餐","午餐","晚餐"];
    return ratios.map((ratio,index) => { const rotated=pool.map((_,j)=>pool[(j+planDay*2+index)%pool.length]); const best=rotated.filter(r=>!used.has(r.id)).sort((a,b)=>Math.abs(a.calories-currentPlan.calories*ratio)-Math.abs(b.calories-currentPlan.calories*ratio))[0] || rotated[0]; used.add(best.id); return {label:labels[index],recipe:best}; });
  }

  function renderPlan() {
    const meals = selectMeals();
    $("#plan-result").innerHTML = `<div class="target-head"><span>每日建议摄入</span><b>${currentPlan.calories}<small> kcal</small></b><p>${esc(currentPlan.warning)}</p></div><div class="target-macros"><span><b>${currentPlan.protein}g</b>蛋白质</span><span><b>${currentPlan.carbs}g</b>碳水</span><span><b>${currentPlan.fat}g</b>脂肪</span><span><b>${currentPlan.fiber}g</b>膳食纤维</span></div><div class="day-nav"><button type="button" data-plan-step="-1">←</button><b>第 ${planDay+1} 天推荐</b><button type="button" data-plan-step="1">→</button></div><div class="meal-list">${meals.map(({label,recipe})=>`<button type="button" data-recipe-id="${esc(recipe.id)}"><span>${label}</span><div><b>${esc(recipe.title)}</b><small>${esc(recipe.category)} · ${esc(recipe.subcategory)}</small></div><strong>${recipe.calories} kcal</strong></button>`).join("")}</div><p class="demo-explain">推荐会随日期轮换并尽量避免连续重复。上传更多菜谱后，组合会更丰富；当前“体验样例”仅用于演示。</p>`;
  }

  function exportBackup() {
    const blob = new Blob([JSON.stringify({version:1,exportedAt:new Date().toISOString(),recipes:personalRecipes}, null, 2)], {type:"application/json"});
    const url = URL.createObjectURL(blob), link = document.createElement("a"); link.href=url; link.download=`grace-recipes-${new Date().toISOString().slice(0,10)}.json`; link.click(); URL.revokeObjectURL(url); toast("菜谱备份已导出");
  }

  async function importBackup(file) {
    try {
      const data = JSON.parse(await file.text()), incoming = Array.isArray(data) ? data : data.recipes;
      if (!Array.isArray(incoming)) throw new Error();
      const existing = new Map(personalRecipes.map(item => [String(item.id), item])); incoming.forEach(item => existing.set(String(item.id), item));
      personalRecipes = [...existing.values()].sort((a,b) => new Date(b.createdAt)-new Date(a.createdAt)); saveRecipes(); renderRecipes(); toast(`已导入 ${incoming.length} 道菜谱`);
    } catch { toast("备份文件格式不正确"); }
  }

  document.addEventListener("click", event => {
    const target = event.target.closest("button, [data-action]"); if (!target) return;
    if (target.dataset.action === "open-upload") openModal("#upload-modal");
    if (target.dataset.action === "open-planner") openModal("#planner-modal");
    if (target.dataset.action === "close-modal") closeModal(target);
    if (target.dataset.action === "close-detail") closeDetail();
    if (target.dataset.category) { activeCategory = target.dataset.category; renderRecipes(); }
    if (target.dataset.recipeId) openDetail(target.dataset.recipeId);
    if (target.dataset.deleteId && confirm("确定删除这道私人菜谱吗？此操作无法撤销。")) { personalRecipes = personalRecipes.filter(item => String(item.id) !== target.dataset.deleteId); saveRecipes(); closeDetail(); renderRecipes(); toast("菜谱已删除"); }
    if (target.dataset.planStep) { planDay = Math.max(0, planDay + Number(target.dataset.planStep)); renderPlan(); }
  });

  document.querySelectorAll(".modal-backdrop").forEach(backdrop => backdrop.addEventListener("mousedown", event => { if (event.target === backdrop) { backdrop.hidden = true; document.body.style.overflow = ""; } }));
  $("#search-input").addEventListener("input", event => { searchQuery = event.target.value; renderRecipes(); });
  $("#category-select").innerHTML = categories.slice(1).map(cat => `<option>${esc(cat.name)}</option>`).join("");
  $("#category-select").addEventListener("change", updateSubcategories); updateSubcategories();
  $("#recipe-form").addEventListener("submit", submitRecipe);
  $("#planner-form").addEventListener("submit", calculatePlan);
  $("#export-button").addEventListener("click", exportBackup);
  $("#import-button").addEventListener("click", () => $("#import-file").click());
  $("#import-file").addEventListener("change", event => { if (event.target.files[0]) importBackup(event.target.files[0]); event.target.value = ""; });
  window.addEventListener("keydown", event => { if (event.key === "Escape") { closeDetail(); document.querySelectorAll(".modal-backdrop").forEach(node => node.hidden = true); document.body.style.overflow = ""; } });

  renderRecipes();
})();
