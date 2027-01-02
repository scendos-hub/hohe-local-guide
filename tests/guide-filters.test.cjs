// Run with node --test tests/guide-filters.test.cjs
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = file=>fs.readFileSync(path.join(__dirname,"..",file),"utf8");
const places = [...JSON.parse(read("places.json")).places,...JSON.parse(read("seoul-49.json"))];
const food = places.filter(p=>p.category==="food");
const source = read("guide-filters.js");
const html = read("index.html");
const fragment = (start,end)=>html.slice(html.indexOf(start),html.indexOf(end,html.indexOf(start)));
const awards = fragment("const bibYears","const michelinHistory")+fragment("const ribbonPlaces","const ribbonLabels");
function fixture(day="2027-01-02",locale="ko"){
  const document={head:{append(){}},getElementById(){return {before(){}}},createElement(){return {}}};
  const clock=class extends Date{static now(){return Date.parse(day+"T03:00Z")}};
  const expose="return {results,dishDescription,dishQuery,matchingMenus,tagged,menus,needs,cuisines,dishKeys,awardKeys,foodGroups,guideLabels,mainMenus,localDishes,localMenus,dishHints,vegetarianMenus,mealAvailable,mildMenus,spicyMenus,lightOnly,soloOnly,menuService};";
  const instrumented=source.replace("  nav.setAttribute(",expose+"\n  nav.setAttribute(");
  const api=vm.runInNewContext(read("special-service.js")+"\n"+awards+"\n"+instrumented+
    "\ninitGuideFilters({places,locale,hasHotelPick:p=>p.hotelPick===true,localizedDesc:p=>p.desc})",{places,locale,document,Date:clock});
  const find=(...tags)=>api.results({mode:"food",tags});
  const has=(name,...tags)=>find(...tags).some(p=>p.name===name);
  const desc=(name,...tags)=>api.dishDescription(find(...tags).find(p=>p.name===name),api.dishQuery(tags,day));
  return {...api,find,has,desc};
}
test("Every food venue and every dish reference resolves",()=>{
  const a=fixture();
  assert.deepEqual(new Set(a.foodGroups.flatMap(([,keys])=>keys)),new Set(a.menus));
  for(const [hint,translations] of Object.entries(a.dishHints)){
    assert.equal(translations.length,11,hint);
    assert.ok(translations.every(Boolean),hint);
  }
  for(const p of food){
    assert.equal(a.cuisines.filter(k=>a.tagged(p,k)).length,1,p.name);
    assert.ok(a.menus.some(k=>a.mainMenus[k].includes(p.name)),p.name);
  }
  for(const [k,names] of Object.entries(a.mainMenus)){
    assert.equal(a.guideLabels[k].length,11,k);
    for(const name of names)assert.ok(food.some(p=>p.name===name),name);
  }
  for(const table of [a.mildMenus,a.spicyMenus,a.vegetarianMenus,a.soloOnly,a.lightOnly,a.menuService]){
    for(const [name,v] of Object.entries(table)){
      for(const k of Array.isArray(v)?v:Object.keys(v))assert.ok(a.mainMenus[k]?.includes(name),name+" "+k);
    }
  }
  for(const k of a.dishKeys)for(const name of a.localDishes[k]){
    assert.ok(a.localMenus[k].some(m=>a.mainMenus[m].includes(name)),name+" "+k);
  }
});
test("Dinner, cuisine union and dish-specific spice level",()=>{
  const {find,has,desc}=fixture("2027-01-01");
  const styles=["kr","cn","jp"], combo=["dinner",...styles,"mild"];
  const merged=new Set(styles.flatMap(k=>find("dinner",k,"mild")));
  assert.deepEqual(new Set(find(...combo)),merged);
  for(const n of ["재벌국수","정면","킹수제만두","진진","진작다이닝 성수점","부촌육회"])assert.ok(has(n,...combo),n);
  for(const n of ["나정순할매쭈꾸미","용두동 쭈꾸미 본점","마복림할머니집","이츠야","옥천옥"])assert.ok(!has(n,...combo),n);
  assert.equal(desc("정면",...combo),"백면");
  assert.equal(desc("정면","hot"),"홍면");
  assert.equal(desc("킹수제만두","mild"),"군만두");
  assert.ok(!has("킹수제만두","mild","덮밥"));
  assert.ok(!has("킹수제만두","light","hot"));
  assert.ok(has("고사리 익스프레스 신당","hot","비건 누들"));
  assert.ok(has("큰기와집","gejang","mild"));
  assert.ok(!has("삼청동수제비","jjukkumi","mild"));
  assert.ok(has("삼청동수제비","jjukkumi","hot"));
  assert.ok(!has("능동미나리 신용산점","yukhoe","곰탕·설렁탕"));
  assert.ok(!has("어머니대성집","solo","수육"));
  assert.ok(!has("재벌국수","solo","sundaePlate"));
  assert.ok(!has("사랑방칼국수","solo","mild"));
});
test("Service and menu restrictions",()=>{
  const {has}=fixture();
  assert.ok(!has("사랑방칼국수","solo","mild"));
  assert.ok(has("사랑방칼국수","solo","칼국수·수제비"));
  assert.ok(!has("진주회관","콩국수"));
  assert.ok(has("진주회관","찌개·전골"));
  assert.ok(fixture("2027-06-01").has("진주회관","콩국수","solo","mild"));
  assert.ok(!fixture("2027-01-11").has("마복림할머니집","lunch"));
  assert.ok(has("회현식당","lunch","정식·반상"));
  assert.ok(!has("회현식당","dinner","정식·반상"));
  assert.ok(has("은주정","dinner","고기구이"));
  assert.ok(!has("은주정","lunch","고기구이"));
  assert.ok(!has("신솔돈","late"));
  assert.ok(has("진가 연남","late"));
});
test("All singles and pairs return unique rows with matching dishes",()=>{
  const a=fixture();
  const keys=[...a.menus,...a.needs,...a.cuisines,...a.dishKeys,...a.awardKeys,"allLocal"];
  for(const [i,k] of keys.entries())for(const j of [null,...keys.slice(i+1)]){
    const tags=j?[k,j]:[k], rows=a.find(...tags);
    assert.equal(rows.length,new Set(rows).size);
    const q=a.dishQuery(tags,"2027-01-02");
    for(const p of rows)assert.ok(a.matchingMenus(p,q).length,p.name+" "+tags);
  }
  for(const locale of ["en","ko","ja","zhHans","zhHant","fr","es","de","id","vi","th"]){
    const t=fixture("2027-01-02",locale);
    for(const k of keys)for(const p of t.find(k)){
      assert.ok(t.dishDescription(p,t.dishQuery([k],"2027-01-02")),p.name+" "+locale+" "+k);
    }
  }
});

test("Individual soup and shared stew remain distinct in every language",()=>{
  for(const locale of ["ko","en","ja","zhHans","zhHant","fr","es","de","id","vi","th"]){
    const a=fixture("2027-01-02",locale), name="소문난성수감자탕";
    assert.ok(a.has(name,"solo","감자국"),locale);
    assert.ok(!a.has(name,"solo","감자탕"),locale);
    assert.ok(!a.has(name,"groupMeal","감자국"),locale);
    assert.ok(a.has(name,"groupMeal","감자탕"),locale);
    const coffee=a.results({mode:"coffee",tags:["drip"]});
    for(const n of ["피어커피","피어커피 광희문","프릳츠 원서점","결"])
      assert.ok(coffee.some(p=>p.name===n),n);
  }
});

test("Scheduled closures exclude only affected dates from dining results",()=>{
  for(const [name,closed,reopens] of [
    ["진작다이닝 성수점","08","09"],["발우공양","02","04"],
    ["시칠리 한남","03","06"],["진가 연남","11","18"]
  ]){
    assert.ok(!fixture("2027-01-"+closed).has(name),name);
    assert.ok(fixture("2027-01-"+reopens).has(name),name);
  }
});

test("All order examples resolve in each of the eleven languages",()=>{
  const a=fixture();
  for(const table of [a.vegetarianMenus,a.mildMenus,a.spicyMenus]){
    for(const [name,orders] of Object.entries(table)){
      for(const [k,dish] of Object.entries(orders)){
        const labels=dish===k?a.guideLabels[k]:a.dishHints[dish];
        assert.equal(labels?.length,11,name+" "+dish);
        assert.ok(labels.every(s=>s.trim().length>0),dish);
      }
    }
  }
  for(const [i,locale] of ["en","ko","ja","zhHans","zhHant","fr","es","de","id","vi","th"].entries()){
    const t=fixture("2027-01-02",locale);
    assert.equal(t.desc("나마스테 동묘점","veg","커리"),t.dishHints["팔락파니르 · 시금치와 치즈가 들어간 커리"][i]);
    assert.equal(t.desc("고사리 익스프레스 신당","veg","hot"),t.dishHints["라유 비빔면"][i]);
    assert.equal(t.desc("부촌육회","solo","yukhoe"),t.dishHints["육회비빔밥"][i]);
    assert.ok(!t.has("부촌육회","solo","육회"));
    assert.ok(t.has("부촌육회","육회"));
    assert.ok(t.has("부촌육회","solo","비빔밥","mild"));
    assert.equal(t.desc("헤키","solo","정식·반상","mild"),t.dishHints["히레카츠정식"][i]);
    assert.equal(t.desc("옥동식 합정","mild"),t.dishHints["돼지곰탕"][i]);
  }
});
test("A dated exception affects only that date, including shortened service",()=>{
  assert.ok(!fixture("2026-12-25").has("무교동 북어국집","dinner"));
  assert.ok(fixture("2026-12-25").has("무교동 북어국집","lunch"));
  assert.ok(fixture("2026-12-24").has("무교동 북어국집","dinner"));
  assert.ok(!fixture("2026-12-30").has("안암","dinner"));
  assert.ok(fixture("2027-01-02").has("안목 성수","dinner"));
  const {mealAvailable}=fixture();
  const p={hours:{weekly:{sat:["11:00–23:30"]},lastOrder:"23:00",
    dateOverrides:{"2027-01-02":{verifiedField:"lastOrder",lastOrder:"21:30"}}}};
  assert.ok(!mealAvailable(p,"late","2027-01-02"));
  assert.ok(mealAvailable(p,"late","2027-01-03"));
});
