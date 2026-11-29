let items_data = [
    {
        name: "AE86", price: 2100, user_select_num: 0, stock: 10, in_user_shopping_car: 0, 
        description: "這台 AE86 遙控車完美還原了經典的黑白熊貓配色與招牌跳燈造型，外型帥氣又充滿情懷。它具備流暢的甩尾飄移操控感，無論在桌面或室內地板都能輕鬆做出帥氣過彎。"
    },
    {
        name: "遙控越野車", price: 1800, user_select_num: 0, stock: 10, in_user_shopping_car: 0,
        description: "專為戶外崎嶇地形設計的遙控車款，最大的特色在於高離地間隙、獨立避震系統以及大顆粒抓地輪胎"
    },
    {
        name: "四驅遙控車", price: 2400, user_select_num: 0, stock: 10, in_user_shopping_car: 0,
        description: "將動力同時傳遞至前後四個車輪的遙控車款，擁有更強的抓地力，無論是戶外越野、攀岩或是甩尾飄移都非常受歡迎。"
    },
    {
        name: "布加迪", price: 3500, user_select_num: 0, stock: 10, in_user_shopping_car: 0,
        description: "主打法國頂級超跑的原廠授權外型，以標誌性的馬蹄形水箱護罩、流線低趴車身與高光澤烤漆為最大賣點，市面常見為適合室內平滑地板馳騁與展示收藏的仿真模型遙控車。"
    },
    {
        name: "法拉利", price: 4300, user_select_num: 0, stock: 10, in_user_shopping_car: 0,
        description: "遙控車以義大利經典法拉利紅烤漆與躍馬廠徽為標誌，市面主力為原廠授權的仿真超跑與 F1 賽車系列"

    },
    {
        name: "p51d遙控飛機", price: 7400, user_select_num: 0, stock: 10, in_user_shopping_car: 0,
        description: "以二戰美國傳奇單引擎戰鬥機為原型的固定翼航模，憑藉經典水滴型座艙罩、機鼻進氣口與多款歷史王牌塗裝（如紅尾塗裝、藍鼻塗裝）深受航模玩家喜愛"
    },
    {
        name: "飛狼遙控直升機", price: 8600, user_select_num: 0, stock: 10, in_user_shopping_car: 0,
        description: "以 1980 年代經典美劇[飛狼]中的超音速武裝直升機為藍本打造的像真遙控直升機，標誌性的黑銀流線塗裝、機腹與兩側武裝掛架以及可收放起落架"
    },
    {
        name: "無人機", price: 23000, user_select_num: 0, stock: 10, in_user_shopping_car: 0,
        description: "透過無線電遙控或自主飛控系統駕駛飛行器，日常旅遊空拍、第一人稱視角競速穿越、專業測繪或是農業噴灑皆可使用"
    },
    {
        name: "迷你無人機", price: 15600, user_select_num: 0, stock: 10, in_user_shopping_car: 0,
        description: "機身輕巧、重量低於 249 克的無人機，適合「掌上自拍 Vlog 機」、「折疊旅遊空拍機」，兼顧隨身攜帶、操作零門檻與高畫質空拍體驗。"
    },
];

//讀取localStorage的資料
const saved = localStorage.getItem("items_data");
if (saved !== null) {
    items_data = JSON.parse(saved);
}

function saveData() {
    localStorage.setItem("items_data", JSON.stringify(items_data));
}