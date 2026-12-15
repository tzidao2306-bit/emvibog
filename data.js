window.GAME_DATA=(()=>{
const LEVELS=[
  {lv:1,name:"Người lạ",need:0,you:"cậu",me:"mình",kiss:0},
  {lv:2,name:"Quen biết",need:120,you:"cậu",me:"mình",kiss:0},
  {lv:3,name:"Bạn bè",need:280,you:"cậu",me:"mình",kiss:1},
  {lv:4,name:"Bạn thân",need:520,you:"cậu",me:"mình",kiss:2},
  {lv:5,name:"Rung động",need:860,you:"cậu",me:"Vi",kiss:3},
  {lv:6,name:"Thích thầm",need:1320,you:"anh",me:"Vi",kiss:4},
  {lv:7,name:"Hẹn hò",need:1920,you:"anh",me:"em",kiss:5},
  {lv:8,name:"Người yêu",need:2680,you:"anh",me:"em",kiss:5},
  {lv:9,name:"Đính ước",need:3600,you:"anh yêu",me:"em",kiss:5},
  {lv:10,name:"Vợ yêu 💍",need:4800,you:"chồng ơi",me:"vợ",kiss:5}
];

const FOOD_CATS=["Trà sữa & Nước","Đồ ngọt","Món Hàn","Món Nhật","Ăn nhanh","Món Việt"];
const FOODS=`
f1|Sữa tươi trân châu đường đen ⭐|0|45|24|28|20|🧋|1
f2|Trà sữa trân châu trắng|0|40|18|16|8|🧋
f3|Trà sữa matcha kem cheese|0|48|18|18|9|🍵
f4|Trà đào cam sả|0|38|14|16|8|🍑
f5|Trà vải hoa hồng|0|40|14|15|7|🌹
f6|Trà dâu tằm tươi|0|42|14|17|8|🍓
f7|Sữa dâu tươi Hàn Quốc|0|32|16|19|9|🥛
f8|Sữa chuối béo ngọt|0|30|16|15|7|🍌
f9|Sữa dừa tươi béo|0|32|16|15|7|🥥
f10|Sữa tươi sô-cô-la|0|30|16|15|7|🍫
f11|Sữa hạt óc chó|0|35|16|12|5|🌰
f12|Sinh tố dâu sữa đặc|0|42|18|18|9|🍓
f13|Sinh tố bơ sáp|0|45|22|15|7|🥑
f14|Sinh tố xoài kem tươi|0|42|18|16|8|🥭
f15|Sinh tố việt quất|0|46|16|16|8|🫐
f16|Nước ép đào hồng|0|36|12|17|9|🍑
f17|Nước ép dưa hấu mát|0|28|12|13|5|🍉
f18|Soda chanh bạc hà|0|30|10|12|5|🫧
f19|Cacao nóng marshmallow|0|44|18|19|10|☕
f20|Trà sữa khoai môn|0|42|20|16|8|🍠
f21|Trà sữa socola bạc hà|0|44|18|15|7|🧋
f22|Sữa chua Yakult đào|0|26|12|15|7|🧴
f23|Kem đào tươi viên tròn|1|38|16|22|12|🍨
f24|Bánh Tiramisu mềm mịn|1|55|24|22|12|🍰
f25|Bánh su kem nhân vani|1|35|20|20|10|🧁
f26|Hộp Macaron pastel|1|65|18|24|13|🍬
f27|Bánh Mochi kem dâu|1|42|20|21|11|🍡
f28|Bông lan trứng muối|1|48|26|19|9|🥮
f29|Crepe ngàn lớp sầu riêng|1|58|24|18|9|🥞
f30|Pudding caramel mềm|1|32|16|17|8|🍮
f31|Croissant bơ tỏi|1|40|22|16|7|🥐
f32|Waffle kem tươi dâu|1|52|25|21|11|🧇
f33|Kem ốc quế vani dâu|1|28|14|18|8|🍦
f34|Donut phủ cốm hồng|1|34|18|17|8|🍩
f35|Socola Nama trà xanh|1|60|15|20|11|🍫
f36|Chè khúc bạch vải|1|38|20|19|9|🥣
f37|Bánh tart trứng Hong Kong|1|34|18|18|8|🥧
f38|Bingsu xoài sữa bào|1|70|26|24|13|🍧
f39|Bánh Red Velvet phô mai|1|56|22|21|11|🍰
f40|Kẹo dẻo đào Nhật|1|25|10|16|7|🍑
f41|Bánh quy bơ hình mèo|1|32|16|18|9|🍪
f42|Panna Cotta chanh dây|1|38|16|18|8|🍮
f43|Tokbokki phô mai sợi|2|55|34|19|9|🍲
f44|Gà rán sốt mật ong Hàn|2|68|38|21|10|🍗
f45|Gà sốt cay phô mai|2|72|38|18|9|🌶️
f46|Kimbap cá ngừ mayo|2|45|32|16|7|🍙
f47|Mì tương đen Jajangmyeon|2|58|38|17|8|🍜
f48|Mì cay cấp độ 1|2|54|36|16|8|🍜
f49|Cơm trộn Bibimbap bò|2|65|42|17|8|🥘
f50|Lẩu kim chi xúc xích|2|95|48|23|12|🍲
f51|Ba chỉ nướng Samgyeopsal|2|110|50|24|13|🥓
f52|Canh rong biển thịt bò|2|50|30|15|7|🥣
f53|Chả cá xiên Odeng|2|35|24|16|7|🍢
f54|Miến trộn Japchae|2|55|34|15|7|🍝
f55|Bánh gạo lắc phô mai|2|40|24|17|8|🧀
f56|Cơm nắm cá hồi rong biển|2|42|30|16|7|🍙
f57|Mandu chiên giòn|2|45|28|16|7|🥟
f58|Hotdog phô mai khoai tây|2|38|28|18|8|🌭
f59|Trứng hấp phồng Hàn|2|36|22|16|7|🍳
f60|Gà hầm sâm bổ dưỡng|2|98|46|20|10|🍗
f61|Set Sushi cá hồi tươi|3|85|36|22|11|🍣
f62|Ramen Tonkotsu trứng đào|3|78|42|20|10|🍜
f63|Takoyaki bạch tuộc|3|48|28|20|9|🐙
f64|Cơm cà ri heo Katsu|3|72|44|18|9|🍛
f65|Sashimi bụng cá hồi|3|115|34|25|13|🐟
f66|Mì Udon thịt bò nóng|3|68|40|17|8|🍜
f67|Bánh cá Taiyaki đậu đỏ|3|35|22|19|9|🐟
f68|Tempura tôm chiên giòn|3|62|30|18|8|🍤
f69|Cơm lươn nướng Unagi|3|120|45|24|13|🍱
f70|Gyoza áp chảo giòn|3|46|28|16|7|🥟
f71|Bánh xèo Okonomiyaki|3|58|34|18|8|🥞
f72|Cơm trứng cuộn Omurice|3|62|38|21|10|🍳
f73|Xiên gà nướng Yakitori|3|52|28|17|8|🍢
f74|Mì lạnh Soba thanh mát|3|60|34|15|7|🥢
f75|Onigiri trứng cá tuyết|3|34|24|16|7|🍙
f76|Lẩu Sukiyaki bò Mỹ|3|130|52|26|14|🍲
f77|Thạch giọt nước anh đào|3|44|14|22|11|🌸
f78|Dorayaki nhân kem dâu|3|36|20|20|10|🥞
f79|Gà rán giòn 2 miếng|4|52|36|18|8|🍗
f80|Burger bò phô mai 2 tầng|4|58|40|17|8|🍔
f81|Pizza hải sản viền phô mai|4|88|46|22|11|🍕
f82|Khoai tây lắc phô mai|4|32|22|17|7|🍟
f83|Mì Ý sốt bò bằm|4|56|38|18|8|🍝
f84|Mì Ý sốt kem nấm|4|60|38|20|9|🍝
f85|Bít tết bò khoai nghiền|4|125|48|25|14|🥩
f86|Gà viên Popcorn|4|36|24|16|7|🍗
f87|Sandwich trứng thịt nguội|4|34|28|15|6|🥪
f88|Bánh mì bơ tỏi phô mai|4|42|26|18|8|🥖
f89|Cánh gà nướng BBQ|4|58|32|18|8|🍗
f90|Salad cá hồi mè rang|4|55|24|16|8|🥗
f91|Bánh Taco bò Mexico|4|48|30|15|7|🌮
f92|Xúc xích Đức nướng|4|30|22|15|6|🌭
f93|Phô mai que kéo sợi|4|35|20|18|8|🧀
f94|Phở bò tái chín Hà Nội|5|50|42|18|8|🍜
f95|Bún chả nem cua bể|5|52|44|19|9|🥢
f96|Bún đậu mắm tôm đầy đủ|5|58|44|18|8|🍱
f97|Cơm tấm sườn bì chả|5|54|46|17|8|🍛
f98|Bánh mì pate xúc xích|5|28|30|15|6|🥖
f99|Bún bò Huế giò heo|5|54|44|17|8|🍜
f100|Gỏi cuốn tôm thịt|5|36|26|17|8|🌯
f101|Bánh cuốn nóng chả quế|5|38|32|16|7|🥟
f102|Xôi xéo hành phi thịt|5|32|36|15|6|🍚
f103|Bánh tráng trộn bò khô|5|26|18|19|9|🥗
f104|Nem chua rán phố cổ|5|34|22|18|8|🍤
f105|Ốc luộc lá chanh|5|45|24|18|9|🐚
f106|Cháo sườn sụn quẩy|5|34|30|17|8|🥣
f107|Cơm gà xối mỡ giòn|5|52|44|17|7|🍗
f108|Lẩu Thái hải sản chua cay|5|120|52|24|13|🍲
`.trim().split("\n").map(l=>{const p=l.split("|");return{id:p[0],name:p[1],cat:+p[2],price:+p[3],hun:+p[4],mood:+p[5],aff:+p[6],ico:p[7],fav:!!p[8]}});

function parseW(s){return s.trim().split("\n").map(l=>{const p=l.split("|");return{id:p[0],name:p[1],lv:+p[2],price:+p[3],sty:p[4],c1:p[5],c2:p[6]}})}
const WARDROBE={
  dress:parseW(`
d0|Trễ vai đen + Váy caro ⭐|1|0|offsh_plaid|#1e1d26|#3a3d4d
d1|Sơ mi trắng + Váy đen|1|0|uniform|#ffffff|#23242e
d2|Cardigan xanh xám + Jean|1|0|cardiset|#89a5c2|#5e82ad
d3|Váy len kem sữa ôm|1|95|knit|#fbf2e6|#e3d0ba
d4|Váy dây đen + Phông trắng|1|110|overall|#22232c|#ffffff
d5|Croptop trắng + Jean rộng|2|130|cropjean|#ffffff|#7ba0c9
d6|Váy trắng tinh khôi|2|120|flare|#ffffff|#b8d3ee
d7|Váy xanh pastel dịu dàng|2|135|puff|#d8ecff|#7ca8d6
d8|Áo dài trắng học sinh|3|180|aodai|#ffffff|#dbe8f5
d9|Váy thủy thủ xanh navy|3|175|uniform|#ffffff|#2d436e
d10|Đầm Lolita đen trắng|4|240|lace|#22202b|#ffffff
d11|Váy len ôm màu đen quyến rũ|4|210|knit|#1e1d26|#3f3d4f
d12|Đầm maxi đi biển trắng|5|235|long|#fffaf5|#8fd4ff
d13|Đầm trễ vai đỏ rượu vang|5|260|offsh_plaid|#7d1d34|#221c24
d14|Yukata xanh đêm pháo hoa|6|300|kimono|#293c61|#a6cef5
d15|Hanbok xanh kem pastel|6|310|hanbok|#e8f4ff|#9ec2e8
d16|Váy cổ tích cẩm tú cầu|6|295|flare|#c8d9ff|#7d9cf5
d17|Váy dạ hội sao đêm|7|380|long|#202542|#ffd875
d18|Váy hầu gái tai mèo|7|350|maid|#1e1c24|#ffffff
d19|Sườn xám lụa đỏ ôm|8|420|slim|#a81f37|#f5d07a
d20|Váy ren trắng công chúa|8|440|lace|#ffffff|#cce3fa
d21|Đầm dạ tiệc nhung đen|9|480|long|#181722|#c9d4e8
d22|Váy Cô Dâu Bông 💍|10|650|bridal|#ffffff|#dceeff`),
  top:parseW(`
t1|Áo trễ vai đen ôm|1|0|offsh|#1e1d26|#3d3b4d
t2|Áo phông trắng ôm body|1|60|tee|#ffffff|#dce2ed
t3|Sơ mi trắng mở cổ|1|75|blouse|#ffffff|#8fa0b8
t4|Áo len mỏng kem sữa|1|85|sweater|#fbf2e6|#dec9b1
t5|Áo croptop trắng ôm|2|95|crop|#ffffff|#cad6e6
t6|Áo thun đen cá tính|2|90|tee|#22222b|#4a4a5e
t7|Cardigan xanh xám|2|115|cardi|#89a5c2|#ffffff
t8|Hoodie xám tiêu ấm áp|3|140|hoodie|#c5cbd6|#4e5566
t9|Sơ mi xanh dương nhạt|3|120|blouse|#d6eaff|#5a89bd
t10|Áo gile nâu cổ điển|3|130|vest|#785846|#ffffff
t11|Áo polo thể thao trắng|4|125|tee|#f7f9fc|#345c8f
t12|Blouse tay bồng trắng|4|155|blouse|#fff8fa|#b6c7de
t13|Áo khoác denim bụi|4|165|cardi|#5a7eb0|#ffffff
t14|Áo len cổ lọ đen ôm|5|160|sweater|#1e1e26|#454557
t15|Áo dệt kim xanh mint|5|150|sweater|#c7efe4|#7ac2b0
t16|Áo trễ vai ren trắng|6|195|offsh|#ffffff|#d2dfed
t17|Sơ mi lụa tím khói|6|185|blouse|#e2d6f7|#927ad1
t18|Áo khoác tweed xám trắng|7|240|cardi|#e5e8f0|#8b94a8
t19|Hoodie đen oversize|7|190|hoodie|#21222b|#697387
t20|Áo len bông cừu kem|8|230|sweater|#fffdf7|#e8d8c5
t21|Croptop ren đen quyến rũ|9|260|crop|#1c1b24|#8ba8cc
t22|Sơ mi trắng rộng của anh|10|320|hoodie|#f7faff|#b8c9e0`),
  bottom:parseW(`
b1|Váy xếp ly caro xám đen|1|0|pleat|#3a3d4d|#d4dae6
b2|Chân váy xếp ly đen|1|65|pleat|#22232c|#484a5e
b3|Váy tennis trắng tinh|1|75|pleat|#ffffff|#d5dde8
b4|Quần jean xanh ống rộng|2|100|pants|#7398c2|#46688f
b5|Quần short jean năng động|2|85|shorts|#668ec4|#466899
b6|Chân váy chữ A kem|2|90|askirt|#f5e8d8|#d4bfa8
b7|Chân váy denim cài khuy|3|115|askirt|#5a7ea8|#d9c89e
b8|Quần tây ống suông be|3|120|pants|#e8d8c3|#c4b199
b9|Váy xếp ly caro đỏ đô|3|125|pleat|#99283e|#eed8dd
b10|Váy tầng ren trắng|4|150|ruffle|#ffffff|#d6e4f5
b11|Quần suông đen hack chân|4|135|pants|#202029|#3d3d4d
b12|Váy xếp ly xanh navy|4|125|pleat|#263659|#ffffff
b13|Short kaki nâu sữa|5|120|shorts|#b59074|#8c6a50
b14|Váy lụa midi xanh khói|5|160|midi|#b7cde3|#7c9ec2
b15|Váy voan midi tím nhạt|6|165|midi|#dfd2f7|#a58ee0
b16|Quần jogger xám thể thao|6|145|pants|#b6bcc7|#7c8391
b17|Váy dạ tweed xám trắng|7|200|askirt|#dce1eb|#8b94a8
b18|Váy chữ A da đen cá tính|7|210|askirt|#1b1a22|#525063
b19|Váy voan xanh đại dương|8|220|midi|#b3dfff|#62a8db
b20|Quần culottes trắng|8|200|pants|#fafcff|#cfd8e8
b21|Váy tầng đen tiểu thư|9|240|ruffle|#22212b|#7c8ca6
b22|Váy ren thiên thần trắng|10|290|ruffle|#ffffff|#d4e8ff`),
  shoes:parseW(`
s0|Tất đen + Boot thấp ⭐|1|0|sockboot|#1b1a22|#24232c
s1|Sneaker trắng basic|1|0|sneaker|#ffffff|#89a5c2
s2|Mary Jane đen + Tất trắng|1|65|mary|#222029|#ffffff
s3|Giày Loafer nâu cổ điển|2|85|flat|#78513c|#d9b89c
s4|Sneaker xanh xám|2|95|sneaker|#d8e6f5|#587a9e
s5|Sandal quai mảnh kem|2|80|sandal|#f5e1cc|#d4b79a
s6|Dép bông mềm ở nhà|2|75|slip|#f2f5fa|#9bb5d4
s7|Boot cổ thấp da đen|3|120|boot|#1e1d26|#454357
s8|Converse cổ cao đen trắng|3|115|boot|#262630|#ffffff
s9|Giày đế độn trắng|4|125|sneaker|#fafcff|#b5c6db
s10|Boot cao cổ màu kem|4|150|tallboot|#f0dfc9|#c7b095
s11|Búp bê nơ bạc|5|140|flat|#dce3ed|#8fa1ba
s12|Sneaker hồng pastel|5|130|sneaker|#ffd6e6|#ffffff
s13|Guốc mộc Nhật truyền thống|6|155|sandal|#c99b72|#4f79a8
s14|Dép đi biển xanh trắng|6|110|slip|#d9eeff|#78b3e6
s15|Cao gót mũi nhọn đen|7|190|heel|#1d1c24|#5a586b
s16|Mary Jane đỏ rượu|7|185|mary|#821d33|#ffffff
s17|Boot lông mùa đông nâu|8|210|tallboot|#9c7156|#fff7f0
s18|Giày Ballet cột dây trắng|8|220|ballet|#ffffff|#cbd8eb
s19|Cao gót màu be thanh lịch|9|230|heel|#f0dbc4|#c9ae91
s20|Boot cao da đen siêu ngầu|9|250|tallboot|#191820|#49475c
s21|Boot đế bánh mì trắng|9|240|boot|#f5f7fb|#b5bfd1
s22|Giày cưới pha lê trắng 💍|10|320|heel|#ffffff|#bfe8ff`),
  acc:parseW(`
a0|Không đeo phụ kiện|1|0|none||
a1|Kẹp tăm ngọc trai ⭐|1|0|clip|#f5f8fc|#ffffff
a2|Choker ren đen quyến rũ|1|85|choker|#1f1d26|#8fb3d9
a3|Kính mắt gọng tròn|2|80|glasses|#302c36|#e8f6ff
a4|Bờm tai mèo đen|2|110|catear|#1d1c24|#ffb3cc
a5|Vòng cổ ngọc trai|2|115|necklace|#ffffff|#dbe8f5
a6|Khăn quàng len xám kem|3|130|scarf|#e8e5df|#b8b3aa
a7|Bờm tai thỏ trắng|3|120|bunny|#ffffff|#ffd1e3
a8|Mũ nồi len đen cá tính|3|140|beret|#22212b|#4a485c
a9|Kính râm tiểu thư|4|150|sunglass|#1c1b24|#c9a66b
a10|Cài hoa cẩm tú cầu xanh|4|135|flower|#8cb8ff|#6bbf78
a11|Cài hoa tường vi hồng|4|135|flower|#ff82ab|#6bbf78
a12|Vòng cổ trái tim bạc|5|160|heartneck|#d8e2f0|#7da8d6
a13|Tai nghe chụp tai trắng|5|180|headphone|#eef3fa|#7a99bd
a14|Mũ cói đi biển vành rộng|5|170|sunhat|#f0d39e|#4f79a8
a15|Nơ ruy băng xanh khói|6|155|bow|#7da0c4|#d8e8f7
a16|Mũ nồi len đỏ đô|6|165|beret|#9e243b|#5c1321
a17|Kẹp gấu bông dễ thương|7|190|bearclip|#b57f5c|#f5d8c4
a18|Nơ kẹp tóc đen nhung|7|175|bow|#1f1d26|#5e5a6e
a19|Bờm sừng tuần lộc Noel|8|220|antler|#8c5a3c|#e6395f
a20|Khăn choàng lụa xanh|8|230|scarf|#b8d5f2|#759fc9
a21|Vương miện bạc công chúa|9|320|tiara|#e8f0fa|#8ab4e0
a22|Khăn voan cô dâu trắng 💍|10|400|veil|#ffffff|#dceeff`)
};

const MAKEUP={
  lip:[["ml1","Hồng đào MLBB tự nhiên",0,"#ff84a4",.46],["ml2","Đào chín trong trẻo",50,"#ff8a75",.58],["ml3","Đỏ cherry tươi",70,"#e62e5c",.68],["ml4","Cam san hô nhẹ",70,"#ff7059",.6],["ml5","Hồng baby kẹo ngọt",65,"#ff8fc4",.62],["ml6","Đỏ rượu quyến rũ",95,"#9e1c3b",.72],["ml7","Đỏ đất thời thượng",90,"#b8453e",.66],["ml8","Son bóng pha lê",110,"#ff6b96",.74]],
  blush:[["mb1","Phớt hồng nhẹ tự nhiên",0,"#ff9ab6",.32,"none"],["mb2","Má đào chín dịu",60,"#ff8f82",.42,"none"],["mb3","Tàn nhang kiểu Hàn",90,"#ff9ab6",.36,"freckle"],["mb4","Sticker trái tim má",100,"#ff9ab6",.38,"heart"],["mb5","Ánh sao lấp lánh",110,"#ff9ab6",.38,"star"]],
  eye:[["me1","Xanh khói dịu nhẹ",0,"#a6bfd9",.25],["me2","Hồng phấn trong trẻo",65,"#ffa6c0",.32],["me3","Nâu tây sắc sảo",75,"#b57b63",.38],["me4","Tím oải hương",85,"#b794f6",.4],["me5","Cam đào rạng rỡ",80,"#ffa07a",.36],["me6","Khói trầm cuốn hút",110,"#5f687a",.45]],
  lens:[["mn1","Xanh xám tự nhiên ⭐",0,"url(#irisBlueGray)"],["mn2","Xanh đại dương sáng",90,"#3e86c7"],["mn3","Xám khói lạnh",95,"#636e82"],["mn4","Nâu sẫm mật ong",85,"#6b3d2b"],["mn5","Tím tinh vân",115,"#6e4ba8"],["mn6","Hồng thạch anh",115,"#b8567e"]]
};

const PETS=`
c1|Mèo Anh lông ngắn|cat|180|#9fa4b0|#d7dbe3|#e6a535
c2|Mèo Mướp vàng cam|cat|140|#f0a454|#fff0dc|#4c8a47
c3|Mèo Trắng mắt xanh|cat|200|#ffffff|#ffe0ec|#4ea8eb
c4|Mèo Tam thể|cat|160|#fff8f0|#e8863c|#548041
c5|Mèo Ragdoll xinh|cat|260|#faf4ed|#705c53|#59b2f5
c6|Mèo Munchkin ngắn|cat|250|#f5d2b3|#fff7ee|#4a372f
c7|Mèo Scottish cụp|cat|240|#c4b7ad|#f5ede6|#e09834
c8|Mèo Ba Tư bông xù|cat|270|#fff2e6|#e6cfba|#5ea361
c9|Mèo Xiêm mặt đen|cat|210|#f0e2cc|#3d302c|#4ea3eb
c10|Mèo Đen tuyền|cat|190|#262530|#424052|#f2c94c
c11|Mèo Bengal báo nhỏ|cat|280|#d99c52|#5c3a1e|#68a84d
c12|Mèo Maine Coon|cat|300|#857870|#d9cfc8|#d6a03c
g1|Corgi mông đào|dog|240|#e89c4d|#ffffff|#36241c
g2|Shiba Inu cười tươi|dog|260|#e8a254|#fff6eb|#2e1f18
g3|Poodle nâu xoăn|dog|220|#b57348|#d99c71|#2b1c16
g4|Samoyed tuyết trắng|dog|290|#ffffff|#eef5fc|#2b2220
g5|Husky ngáo mắt xanh|dog|280|#6c7382|#ffffff|#5ebaff
g6|Golden hiền lành|dog|250|#e8be72|#fff0cf|#3b281e
g7|Pomeranian bông nhỏ|dog|240|#ffdcb0|#fff7eb|#2e1f19
g8|Pug mặt xệ cute|dog|210|#d9c0a3|#382e29|#261d1a
g9|Alaska khổng lồ|dog|310|#4a4e5c|#ffffff|#362720
g10|Chihuahua bé xíu|dog|180|#e6c39c|#fff3e3|#2b1d17
g11|Beagle tai dài|dog|220|#c7854c|#ffffff|#36241c
g12|Border Collie|dog|270|#282a33|#ffffff|#4a3525
`.trim().split("\n").map(l=>{const p=l.split("|");return{id:p[0],name:p[1],type:p[2],price:+p[3],c1:p[4],c2:p[5],eye:p[6]}});

const PET_SHOP=[
  {id:"pf1",name:"Pate cá hồi tươi",type:"food",price:35,hun:30,hap:16,ico:"🥫"},
  {id:"pf2",name:"Hạt cao cấp",type:"food",price:30,hun:28,hap:12,ico:"🥣"},
  {id:"pf3",name:"Súp thưởng Churu",type:"food",price:25,hun:18,hap:24,ico:"🍡"},
  {id:"pf4",name:"Xương gặm sữa",type:"food",price:28,hun:22,hap:18,ico:"🦴"},
  {id:"pf5",name:"Thịt bò sấy khô",type:"food",price:42,hun:35,hap:20,ico:"🥩"},
  {id:"pf6",name:"Sữa thú cưng",type:"food",price:25,hun:20,hap:16,ico:"🥛"},
  {id:"pt1",name:"Cần câu lông vũ",type:"toy",price:45,hun:0,hap:28,ico:"🪶"},
  {id:"pt2",name:"Cuộn bóng len màu",type:"toy",price:35,hun:0,hap:24,ico:"🧶"},
  {id:"pt3",name:"Chuột bông chít chít",type:"toy",price:40,hun:0,hap:26,ico:"🐭"},
  {id:"pt4",name:"Đĩa bay cao su",type:"toy",price:45,hun:0,hap:25,ico:"🥏"},
  {id:"pt5",name:"Gối ôm cá chép",type:"toy",price:55,hun:0,hap:30,ico:"🐟"},
  {id:"pt6",name:"Nhà cây mini",type:"toy",price:90,hun:0,hap:42,ico:"🏡"}
];

const LOCATIONS=[
  {id:"home",name:"Phòng của Bông",ico:"🏠",lv:1,bg:["#f7faff","#e9f1fa","#d9e6f4"],lines:["Ở phòng với {you} thấy thoải mái ghê.","Phòng {me} hơi nhiều gấu bông, đừng cười nhé.","Hôm nay {you} muốn chơi gì với {me}?"]},
  {id:"milktea",name:"Quán Trà Sữa",ico:"🧋",lv:1,bg:["#fff3e6","#ffe0c2","#f7c7a3"],lines:["Mùi trân châu đường đen thơm nức mũi luôn!","Cho {me} 70% đường ít đá nhé {you}!","Quán này có góc cửa sổ sống ảo xinh cực."]},
  {id:"book",name:"Nhà Sách",ico:"📚",lv:1,bg:["#f7f1e3","#eadcc2","#d9c3a3"],lines:["Suỵt, khu truyện tranh ở đằng kia kìa!","{you} chọn giúp {me} một quyển truyện hay đi.","Mùi giấy sách mới dễ chịu thật đấy."]},
  {id:"bakery",name:"Tiệm Bánh Ngọt",ico:"🍰",lv:1,bg:["#fff0f5","#ffd6e5","#f7b5ce"],lines:["Tủ bánh nhìn cái nào cũng muốn ăn hết á!","Kem dính khóe miệng {me} à? Đừng nhìn mà!","Tiệm này có bánh su kem đỉnh lắm luôn."]},
  {id:"park",name:"Công Viên Giải Trí",ico:"🎡",lv:2,bg:["#e3f6ff","#bde4ff","#91ccfa"],lines:["Lên vòng quay kia đi {you}! Chắc đẹp lắm.","{me} muốn ăn kẹo bông gòn màu hồng cơ!","Gió mát rượi luôn á, vui quá đi!"]},
  {id:"garden",name:"Vườn Hoa Tường Vi",ico:"🌷",lv:2,bg:["#eefce8","#d4f2cb","#ffd6e8"],lines:["Hoa tulip với cẩm tú cầu nở đẹp mê mẩn luôn!","{you} chụp cho {me} một tấm ở bụi tường vi nhé!","Hoa ở đây thơm dịu ghê."]},
  {id:"petcafe",name:"Cà Phê Mèo & Pet Shop",ico:"🐱",lv:2,bg:["#fff4e8","#fde3c8","#f0caa8"],lines:["Ôi bé mèo kia tròn như cục bông luôn kìa!!","Nhìn cái chân ngắn lũn cũn cưng xỉu!","{me} muốn ngồi đây vuốt mèo cả ngày quá."]},
  {id:"cinema",name:"Rạp Chiếu Phim",ico:"🎬",lv:2,bg:["#1b182e","#2c2447","#161224"],isCinema:true,lines:["Mua bắp rang bơ caramel nhé {you}!","Rạp tối om rồi kìa, ngồi sát lại chút nha..."]},
  {id:"mall",name:"Trung Tâm Thương Mại",ico:"🛍️",lv:3,bg:["#f3efff","#e2d6ff","#d1bffa"],lines:["Qua máy gắp thú bông kia đi {you}, con mèo trắng cute quá!","Chụp ảnh photobooth hai đứa mình không?","Đi mua sắm với {you} mãi không mỏi chân."]},
  {id:"aquarium",name:"Thủy Cung",ico:"🐠",lv:3,bg:["#0f2d4a","#184e77","#1e6091"],lines:["Ánh nước xanh phản chiếu hợp với màu mắt {me} ghê!","Nhìn đàn sứa phát sáng kìa {you}, lung linh quá!","Trong đường hầm thủy cung chỉ có hai đứa mình thôi nhỉ..."]},
  {id:"westlake",name:"Hồ Tây Hoàng Hôn",ico:"🌅",lv:4,bg:["#ffcdb2","#ff9b85","#7c5295"],lines:["Hoàng hôn Hồ Tây hôm nay màu tím hồng đẹp quá...","Gió hồ hơi lạnh, đứng sát chắn gió cho {me} nhé.","Đi dạo hồ ăn kem ốc quế với {you} thích thật."]},
  {id:"nightmkt",name:"Chợ Đêm Phố Đi Bộ",ico:"🌃",lv:4,bg:["#1e1b33","#382b5c","#59386b"],lines:["Đông người quá, nắm tay kẻo lạc {me} nhé!","Mùi bánh nướng với xúc xích thơm điếc mũi luôn!","Hôm nay đi chơi khuya một chút vui ghê."]},
  {id:"beach",name:"Bãi Biển Mùa Hè",ico:"🏖️",lv:5,bg:["#a8e6ff","#7ad1fa","#ffe8b8"],lines:["Nước biển mát lạnh luôn! Đừng té nước vào tóc {me} nhé!","Nghe tiếng sóng bên cạnh {you} thấy bình yên cực.","Chiều nay hai đứa mình ngắm sao trên biển nha!"]}
];
const MOVIE_GENRES=[
  {id:"horror",name:"👻 Phim Ma Kinh Dị",evId:"e97"},
  {id:"romance",name:"💕 Phim Tình Cảm Lãng Mạn",evId:"e98"},
  {id:"action",name:"💥 Phim Hành Động Kịch Tính",evId:"e99"},
  {id:"anime",name:"🎀 Phim Hoạt Hình Dễ Thương",evId:"e100"}
];

// Mood flags on bad choices: 1=phồng má/dỗi nhẹ, 2=khóc mếu, 4=ghen tối mặt, 5=giận dữ đáng sợ
const CHATS=`
1|Hôm nay nhìn {me} có xinh không?|Xinh nhất luôn, nhìn là muốn ngắm mãi.~Hì hì thật không đấy? Ngại quá đi...|Xinh kiểu má bánh bao cưng lắm.~Ơ đừng chọc má {me} nữa mà~|Cũng bình thường thôi.~...Hứ, đi mà nhìn người khác đi.~1
1|{you} đang làm gì thế, bận không?|Rảnh lắm, chỉ muốn trò chuyện với {me}.~Nghe vậy {me} vui ghê á!|Hơi bận nhưng vẫn ưu tiên {me}.~Cảm ơn {you}, đừng làm quá sức nha.|Bận lắm, hỏi nhanh đi.~...Xin lỗi làm phiền.~2
1|Giữa mèo với chó {you} thích con nào hơn?|Thích mèo mềm mềm giống {me}.~Ai chảnh đâu chứ, nhưng {me} mê mèo cực!|Thích cả hai, sau nuôi chung luôn.~Nghe dễ thương quá trời!|Chẳng thích con nào, phiền phức.~Hơi buồn nha, mấy bé đáng yêu mà...~1
1|Tự dưng {me} thèm sữa tươi trân châu đường đen quá...|Mua liền cho {me} ly full topping!~Áaa tuyệt vời nhất luôn!!|Lát hai đứa qua quán trà sữa nha.~Chốt kèo luôn, cấm quên đấy!|Uống ít thôi kẻo béo.~...Không cần {you} nhắc.~1
1|Màu mắt xanh xám này của {me} nhìn có lạ không?|Đẹp xuất sắc, trong veo cuốn hút cực kỳ!~Hì hì nghe thích ghê, cảm ơn {you}!|Rất hợp với mái tóc đen của {me}.~Đúng gu luôn đúng không~|Nhìn hơi lạnh lùng, đáng sợ.~...Vậy đừng nhìn vào mắt {me} nữa.~4
1|Tóc mái ngố này có làm mặt {me} bị trẻ con không?|Hợp cực kỳ, xinh như búp bê vậy.~Thật hả? {me} cứ sợ bị ngố cơ!|Trẻ con mới đáng yêu, cưng muốn xỉu.~Xì, dẻo miệng quá đi~|Nhìn hơi giống học sinh cấp hai thật.~Hứ, chẳng biết an ủi gì hết.~1
1|Nếu sau này {me} tăng cân má tròn hơn nữa thì sao?|Càng tròn càng dễ nựng, thích thêm!~Chỉ có {you} mới nói câu này, hihi!|{me} ăn gì cũng xinh, đừng nhịn ăn nha.~Nghe ấm lòng ghê á...|Thì phải tập thể dục giảm cân ngay.~...{you} chê {me} chứ gì.~1
1|{you} thích loài hoa nào nhất?|Hoa tường vi với tulip giống {me} thích.~Ơ sao nhớ kỹ sở thích của {me} thế?!|Cẩm tú cầu dịu dàng như {me}.~Nghe ngọt thế, tim đập nhanh nè!|Hoa nào chẳng giống nhau, tốn tiền.~Khô khan quá đi mất...~1
1|Trời nay mát ghê, {you} thích mùa đông hay mùa hè?|Mùa đông để ủ ấm tay cho {me}.~Nghe ấm áp ghê á...|Mùa hè để đi biển ăn kem đào.~Đi biển ăn kem thì hết sẩy!|Mùa nào cũng chán òm.~Sao {you} bi quan thế...~1
1|Nếu {me} học kém bị điểm thấp, {you} có chê không?|Không bao giờ, ngồi kèm {me} học lại ngay.~Nghe đỡ tủi thân hẳn luôn á...|Hơi ngốc chút nhưng vẫn cưng.~Bảo ai ngốc đấy hả, nhưng tha cho đấy!|Chê chứ, học hành kiểu gì thế.~Hức... {me} cố lắm rồi mà...~2
1|{you} có hay đọc truyện tranh hay cày phim không?|Có, tối nay cày chung một bộ đi!~Tuyệt, {me} biết nhiều bộ hay lắm!|Ít xem, nhưng {me} thích thì xem cùng.~Vậy để {me} chọn bộ siêu cute!|Trẻ con mới đọc mấy thứ đó.~...Kệ {me}.~1
1|Nốt ruồi lệ dưới mắt trái của {me} nhìn có kỳ không?|Không hề, nó làm mắt {me} có duyên cực!~Hì hì mẹ cũng bảo nốt ruồi duyên đấy!|Nhìn rất đặc biệt, dễ nhận ra ngay.~Nghe vậy cũng vui vui~|Nhìn cứ buồn buồn sao ấy.~Thật à... làm {me} hơi tự ti đó...~1
1|Hôm nay {you} thấy {me} có thơm mùi đào không?|Thơm dịu lắm, đứng gần là biết ngay.~Nước hoa hương đào nhài ruột của {me} đấy!|Thơm ngọt muốn ăn luôn á.~Ơ kìa nói gì kỳ cục vậy~|Chẳng ngửi thấy mùi gì cả.~Mũi {you} bị nghẹt rồi chắc luôn!~1
1|Lúc buồn chán nhất {you} thường làm gì?|Tìm {me} nói chuyện là hết buồn liền.~Vậy lúc nào buồn cũng tìm {me} nha!|Đi ăn một bữa thật ngon.~Giống {me}, ăn đồ ngọt là hết stress!|Ngủ một mình không nói với ai.~Đừng im lặng lâu quá nha, {me} lo.~1
1|{me} sợ gián với côn trùng lắm, lỡ trong phòng có thì sao?|Gọi ngay, chạy qua xử lý trong 3 giây!~Anh hùng quá đi, đỡ sợ hẳn!|Đuổi nó ra ngoài giúp {me} liền.~Cảm ơn {you}, nghĩ tới đã nổi da gà!|Con gián bé xíu có gì đâu mà sợ.~Nó biết bay mà! {you} chẳng hiểu gì!~1
1|{you} thích ăn kem vị gì nhất?|Kem đào tươi giống {me}!~Hợp gu quá trời luôn á!|Kem socola bạc hà mát lạnh.~Vị đó cũng thanh mát lắm nha!|Không thích ăn kem, ê răng.~Tiếc ghê, mùa đông ăn kem mới đã.~1
1|Thỉnh thoảng {me} thấy hơi cô đơn giữa chỗ đông người...|Đừng sợ, có {you} luôn ở bên cạnh rồi.~...Cảm ơn {you}, nghe ấm áp thật sự.|Lúc nào thấy trống trải cứ nhắn ngay nha.~{me} nhớ rồi, không giấu một mình nữa.|Chắc do nghĩ nhiều quá thôi.~...Ừ, chắc do {me} nhạy cảm quá.~2
1|Bộ móng màu hồng thạch hôm nay có hợp với {me} không?|Hợp cực kỳ, tay trắng sơn gì cũng đẹp.~Biết ngay {you} có mắt thẩm mỹ mà!|Màu trong veo nhìn sang lắm.~Cảm ơn nha, làm gần hai tiếng đó!|Làm móng tốn tiền, để trơn đẹp hơn.~Con gái thích làm đẹp chút xíu mà...~1
1|Nếu {me} cứ hỏi mấy câu vu vơ thế này có phiền không?|Không bao giờ phiền, nghe {me} nói vui lắm.~Thật nha, cấm sau này bảo nói nhiều đấy!|Hơi lắm mồm chút nhưng dễ thương.~Vừa chê vừa khen là sao hả!|Thỉnh thoảng cũng hơi phiền thật.~...Vậy {me} không làm phiền nữa.~1
1|Cuối tuần {you} định rủ {me} đi đâu chơi không?|Mở bản đồ lên chọn chỗ {me} thích đi!~Yay! Đi thủy cung hoặc tiệm bánh nha!|Đi xem phim rồi ăn gà rán mật ong!~Chuẩn bài luôn, {me} thay đồ liền!|Ở nhà cho khỏe, ra đường mệt lắm.~Chán òm à...~1
1|{you} thấy tính cách của {me} có khó chiều không?|Đáng yêu mà, chiều {me} là niềm vui.~Nói ngọt xớt à, nhưng thích lắm!|Hơi hay dỗi nhưng ly trà sữa là hết.~Này, sao biết tẩy {me} rõ thế?!|Khó chiều thật, hay dỗi vô cớ.~...Hứ, thế thôi đừng chiều nữa.~1
1|Khi lo lắng {me} hay vô thức cắn môi lắm...|Thấy là nhắc nhẹ và xoa tay cho đỡ căng thẳng.~Dịu dàng quá đi mất...|Mua son dưỡng hương đào cho {me} bôi suốt ngày.~Thơm quá chắc không dám cắn nữa!|Đau chảy máu rồi tự chừa thôi.~Phũ phàng thế...~1
1|{you} thích con gái mặc váy hay quần jean hơn?|{me} mặc gì cũng tôn dáng đẹp hết!~Câu trả lời chuẩn điểm 10 luôn nha!|Thích {me} mặc đồ ôm gọn thanh lịch.~Lát vô tủ đồ phối cho {me} nha!|Mặc sao gọn là được, không quan tâm.~Chẳng có tâm hồn nghệ thuật gì cả...~1
1|Nếu hai đứa cùng nấu ăn, {you} muốn làm món gì?|Mì Ý kem nấm với bít tết nhé!~Nghe sang xịn mịn quá, {me} phụ nha!|Làm bánh Tiramisu ăn chung!~Thích!! Cấm trét kem lên mũi {me} nha!|Gọi ship cho nhanh, nấu lỡ cháy bếp.~Ơ nấu chung vui hơn mà...~1
1|{you} có hay nói dối không? {me} ghét nhất nói dối.|Tuyệt đối thành thật với {me}, hứa luôn.~Móc ngoéo nha, đừng bao giờ gạt {me}!|Chỉ giấu khi tạo bất ngờ tặng quà thôi.~Nếu là bất ngờ vui thì tạm tha~|Thỉnh thoảng nói dối cho qua chuyện.~...Đừng bao giờ để {me} phát hiện {you} nói dối.~5
1|Tối qua {me} mơ thấy lạc vào thành phố kẹo ngọt luôn á!|Thế có chia cho {you} viên nào không?~Có chứ, gom cả túi kẹo đào mang về luôn!|Đúng là tâm hồn ăn uống số một.~Tại tối qua hơi đói bụng đó mà!|Mơ vớ vẩn thế cũng kể.~...Không kể nữa.~1
1|Có một điều ước ngay lúc này, {you} ước gì?|Ước {me} lúc nào cũng cười tươi thế này.~Sao nói câu nào cũng trúng tim thế...|Ước thật nhiều Xu mua hết tủ đồ cho {me}!~Áaa giàu sang quá, ủng hộ hai tay!|Ước ngủ một mạch 20 tiếng.~Lười thế ai đi chơi với {me}!~1
1|Hôm nay gió mát quá, {me} muốn đi dạo ghê.|Đi liền, mình qua Hồ Tây hoặc Vườn hoa nhé!~Đi thôi, nhớ chụp ảnh cho {me} nha!|Đi bộ ra tiệm mua kem đào ăn nha.~Tuyệt vời, mua hai cây luôn!|Nắng gió hại da, ngồi trong phòng đi.~Ở mãi trong phòng chán lắm...~1
1|Đôi lúc {me} thấy hơi ghen tị khi thấy người khác giỏi hơn...|Mỗi người giỏi một kiểu, {me} có sức hút riêng!~Nghe {you} nói {me} tự tin lên hẳn!|Cố từng chút là được, đừng áp lực nhé.~Cảm ơn {you} luôn động viên {me}.|Ghen tị làm gì, xấu tính lắm.~Hức... {me} có cố tình thế đâu...~2
1|{you} có nhớ lần đầu tiên mình nói chuyện không?|Nhớ rõ từng chi tiết luôn, ấn tượng mãi.~Hì hì lúc đó {me} còn rụt rè lắm cơ.|Nhớ chứ, lúc đó thấy {me} xinh ơi là xinh.~Ngại quá đi, nóng hết mặt rồi!|Chẳng nhớ nữa, lâu quá rồi.~...Vậy mà {me} nhớ rất kỹ luôn.~1
1|Uống trà sữa có nên thêm kem cheese không nhỉ?|Thêm hẳn hai lớp kem cheese cho béo ngậy!~Quá hiểu ý {me} luôn!!|Một lớp vừa thôi kẻo ngấy nha.~Chuẩn, uống kèm trân châu là đỉnh nhất!|Uống nước lọc cho lành.~Chán {you} ghê...~1
1|Nếu đang đi chơi trời đổ mưa rào bất ngờ thì sao?|Che ô hết sang {me}, ướt một bên vai cũng chịu.~Đừng để cảm lạnh nha, đứng sát chung ô đi!|Chạy vào quán cà phê trú mưa uống cacao nóng.~Cảnh đó lãng mạn y như phim Hàn luôn!|Ai chạy nhanh hơn người đó về trước.~Bỏ {me} lại một mình dưới mưa hả?!~5
1|{me} mê tokbokki kéo sợi phô mai Hàn Quốc cực!|Bữa sau đi buffet tokbokki thả ga nhé!~Nhớ lời đấy nha, bụng {me} kêu rồi nè!|Mua ngay trong mục Cho ăn cho {me} liền!~Yêu cái sự chiều chuộng này quá!|Cay lắm, ăn đau dạ dày.~Chọn loại không cay nhiều phô mai là được mà~1
1|Hôm nay tâm trạng của {you} thế nào?|Vui lắm vì được ở cạnh {me}.~Hì hì {me} cũng vui lây luôn á!|Hơi mệt chút nhưng thấy {me} là hết mệt.~Lại đây {me} vỗ vai cổ vũ cho hết mệt nè!|Bình thường, chẳng có gì vui.~Để {me} kể chuyện cười cho vui nha.~1
1|Hai đứa chia nhau một bên tai nghe nghe nhạc không?|Ý hay đấy, bật bài ballad nhẹ nhàng nhé.~Ngồi sát nghe chung một bài ấm áp ghê!|Nghe Kpop sôi động cho vui!~Đúng gu {me} luôn, mở lên đi!|Thích nghe một mình hơn.~...Ừ, vậy thôi.~1
1|Trong tủ đồ của {me}, {you} thích phong cách nào nhất?|Đồ trễ vai đen sang chảnh tôn dáng nhất!~Biết ngay {you} cực mê gu này mà!|Phong cách thanh lịch gọn gàng.~Lát vô tủ đồ phối cho {me} nha!|Bộ nào cũng thấy bình thường.~Mất công {me} phối đồ đẹp cho xem...~1
1|Bữa sáng {you} hay ăn món gì?|Phở bò Hà Nội nóng hổi!~Ôi nhắc tới phở là thèm luôn á!|Bánh mì nóng với hộp sữa tươi.~Nhanh gọn ngon, nhớ ăn đầy đủ nhé!|Toàn nhịn sáng ngủ nướng.~Hại dạ dày lắm, mai ăn cùng {me} đi!~1
1|{me} sợ cảm giác bị bỏ rơi một mình lắm...|Sẽ không bao giờ bỏ rơi {me} đâu, yên tâm nhé.~...Thật nhé? Đừng bao giờ thất hứa nha.|Lúc nào cũng sẽ quay lại tìm {me} đầu tiên.~Nghe vững dạ hẳn luôn á...|Ai rồi cũng phải tự lập một mình thôi.~Hức... sao nói câu đó tàn nhẫn vậy...~2
1|Nếu nuôi một bé mèo con, {you} đặt tên nó là gì?|Đặt là Tiểu Bông cho hợp đôi với {me}!~Hì hì nghe như hai chị em ấy nhỉ!|Đặt là Kem Đào hoặc Trân Châu!~Aaa tên dễ thương muốn xỉu luôn!!|Đặt là Mèo Số 1 cho dễ nhớ.~Tên gì khô khan quá trời!~1
1|Hôm nay mắt {me} có thâm không? Tối qua cày phim khuya...|Vẫn long lanh xinh đẹp lắm, tối nay ngủ sớm nha.~Vâng tối nay {me} ngoan đi ngủ đúng giờ!|Đắp mặt nạ rồi nghỉ ngơi đi nha.~Chu đáo quá đi, cảm ơn {you}!|Thâm đen như gấu trúc rồi kìa.~...Đi soi gương đây, đừng nói nữa.~1
1|{you} có tin vào duyên phận không?|Có, nhờ duyên phận mới gặp được {me} đấy.~Nói ngọt vậy ai chịu cho nổi~|Tin một nửa, nửa còn lại do mình tự giữ.~Nghe trưởng thành và đáng tin cậy ghê!|Toàn chuyện nhảm nhí.~Lãng mạn lên xíu có mất gì đâu...~1
1|Nếu {me} lỡ làm đổ nước ra bàn thì {you} phản ứng sao?|Xem {me} có bị ướt hay bỏng không trước đã.~Ấm áp thật sự luôn á...|Lấy khăn giấy lau cùng {me}, chuyện nhỏ mà!~Cảm ơn nha, {me} hay hậu đậu lắm!|Mắng cho một trận vì đoảng.~Hức... {me} đâu có cố ý đâu...~2
1|Đoán xem trong túi {me} lúc nào cũng có gì?|Son dưỡng, gương nhỏ với kẹo đào đúng không?~Chuẩn không cần chỉnh luôn! Siêu thật!|Điện thoại với khăn giấy thơm.~Đúng quá trời, đoán giỏi thế!|Chắc toàn giấy vụn.~Này! Túi {me} gọn gàng thơm phức nhé!~1
1|Đi dạo Hà Nội ban đêm thích nhất là gì nhỉ?|Ăn kem Tràng Tiền giữa gió lạnh!~Chuẩn đặc sản luôn, lạnh mà vẫn mê!|Dạo quanh bờ hồ nghe nhạc đường phố.~Không khí chill cực kỳ luôn ha!|Ở nhà đắp chăn cho ấm.~Thỉnh thoảng ra ngoài hít gió cũng thích mà.~1
1|{me} hơi sợ độ cao, đi đu quay {you} có ngồi cạnh không?|Ngồi sát bên, nắm chặt tay không buông.~Có {you} ngồi cạnh chắc {me} hết sợ liền!|Che mắt cho {me} nếu thấy chóng mặt nha.~Nói thế làm tim đập thình thịch rồi nè!|Sợ thì đứng dưới giữ túi đi.~...Chẳng ga lăng chút nào.~1
1|Giữa sushi cá hồi với gà rán mật ong, {you} chọn món nào?|Chọn cả hai, mua hết cho {me} ăn!~Phóng khoáng thế sao không thích được!|Gà rán mật ong giòn tan!~Nghĩ tới thôi đã chảy nước miếng rồi!|Món nào cũng béo, ăn rau thôi.~Chán òm à...~1
1|{you} thấy giọng nói của {me} nghe thế nào?|Ngọt ngào trong trẻo, nghe hoài không chán.~Hì hì ngại quá đi à~|Mềm mại đáng yêu như mèo con.~Meo~ khen nữa đi nào!|Hơi nhỏ, nhiều lúc nghe không rõ.~Tại {me} nói nhẹ nhàng chứ bộ...~1
1|Hôm nay {me} định làm bánh quy hình mèo, {you} ăn thử không?|Ăn sạch không chừa một mẩu luôn!~Nhớ nha, lỡ hơi ngọt cũng phải khen đó!|Làm chung với nhau luôn cho vui!~Tuyệt vời, hai đứa bày bột ra nha!|Sợ đau bụng lắm, nhường mèo ăn đi.~...Không thèm làm cho ăn nữa!~1
1|Nếu {me} giận mà im lặng không nói gì thì {you} làm sao?|Dỗ dành nhẹ nhàng, mua trà sữa đường đen năn nỉ!~Đúng bài luôn... bị bắt thóp mất rồi!|Kiên nhẫn hỏi han tới khi {me} mở lòng.~Đừng bao giờ im lặng bỏ mặc {me} nhé.|Giận thì kệ, bao giờ hết tự nói.~...Biết thế rồi.~4
1|{you} có thích chụp ảnh kỷ niệm cùng {me} không?|Thích chứ, chụp đầy bộ nhớ máy luôn!~Nhớ cài làm hình nền nữa nha~|Thích chụp lúc {me} cười tự nhiên nhất.~Ê nhớ chọn góc đẹp mới lưu nha!|Ngại chụp ảnh lắm, thôi bỏ qua.~Hơi hụt hẫng xíu nha...~1
1|Nắng chiều nay đẹp ghê, ước gì thời gian chậm lại xíu.|Vì ở cạnh {me} nên thời gian trôi nhanh đấy.~Nói khéo quá trời luôn á!|Cứ tận hưởng từng phút bên nhau là đủ rồi.~Nghe dịu dàng quá đi...|Chậm lại cho lâu hết ngày à?~Phá hỏng hết không khí lãng mạn...~1
2|Hôm nay ra ngoài thấy con bướm đậu lên hoa tulip đẹp cực!|Chắc nó tưởng {me} là bông hoa đẹp nhất vườn!~Hihi sến nhưng mà dễ thương ghê!|Lần sau thấy nhớ gọi chụp hình cùng nha.~Chốt luôn, nhất định chụp!|Côn trùng bay lung tung ghê chết.~Ơ con bướm xinh mà có phải gián đâu!~1
2|{you} có hay uống cà phê không? {me} thấy đắng lắm.|Thích uống trà sữa cùng {me} hơn!~Đúng chuẩn đồng minh đồ ngọt luôn!|Uống chút cho tỉnh táo, nhưng {me} uống sữa thôi nha.~Ừm, {me} trung thành với sữa dâu!|Lớn rồi phải uống cà phê đen mới ngầu.~Đắng nghét sao uống nổi chứ...~1
2|Nếu có cỗ máy thời gian {you} muốn đi về đâu?|Quay lại gặp {me} sớm hơn một chút!~Áa nghe ngọt xỉu luôn á...|Đi tới tương lai xem hai đứa thành công cỡ nào.~Nghe hào hứng quá đi!|Quay lại mua tờ vé số trúng độc đắc.~Thực tế quá trời luôn á...~1
2|{me} vừa mua thêm mấy cặp kẹp tóc ngọc trai siêu xinh!|Đeo lên thử đi, cái nào trên tóc {me} cũng đẹp!~Hihi lát mở tủ đồ phối ngay nha!|Hợp với mái ngố đen của {me} cực kỳ luôn.~Cảm ơn {you} khen nhé!|Mua lắm thế, đeo sao hết.~Con gái thích sưu tầm kẹp tóc mà...~1
2|Thỉnh thoảng {me} hay bị tủi thân vặt lắm...|Cứ kể hết cho {you} nghe, không phải chịu một mình đâu.~Cảm ơn {you}, thấy dễ chịu hơn hẳn.|Đưa vai đây dựa một lát cho hết buồn nha.~Ấm áp quá đi...|Tủi thân vặt chi cho mệt người.~...Biết thế không kể.~2
3|Dạo này {me} hay nhớ tới mấy câu chuyện mình kể với nhau...|{you} cũng hay nghĩ tới {me} suốt đấy.~Thật hả... tự dưng má nóng ran luôn!|Tại hai đứa hợp cạ nhau quá mà!~Ừ nhỉ, nói chuyện với {you} thoải mái thật.|Chắc do rảnh quá đấy.~...Thôi coi như {me} chưa nói gì.~1
3|Nếu có ai cố bắt chước phong cách của {me}, {you} có nhầm không?|Không đời nào, {me} là duy nhất không ai thay thế!~Nghe câu đó {me} yên tâm cực kỳ!|Nhìn đôi mắt xanh xám với nốt ruồi lệ là nhận ra ngay.~Tinh mắt ghê ta!|Chắc nhìn cũng na ná nhau thôi.~...{you} nói lại xem ai giống {me}?~4
3|Tiêu chuẩn người yêu lý tưởng của {you} là gì?|Xinh xắn, tóc đen mái ngố, mắt xanh xám giống {me}.~Ơ tả ai nghe quen quá vậy trời?!|Hiền lành, thật lòng và luôn ở bên nhau.~Tiêu chuẩn ấm áp ghê ha...|Chẳng có tiêu chuẩn, gặp ai hợp thì quen.~Nghe cứ hờ hững sao ấy...~4
3|Tối nay trước khi ngủ {you} có chúc {me} ngủ ngon không?|Đêm nào cũng chúc, thiếu sao được!~Vậy {me} chờ tin nhắn của {you} nha!|Còn hát ru nếu {me} khó ngủ nữa.~Hì hì hứa rồi đấy nhé!|Quên mất tiêu thì thôi.~...Không thèm chờ nữa.~1
3|Nếu {me} bị ốm sốt nằm ở nhà một mình thì sao?|Mua cháo nóng, thuốc qua chăm ngay lập tức!~Được quan tâm thế khỏi bệnh trong 1 nốt nhạc!|Gọi điện trông chừng tới khi hạ sốt.~Cảm ơn {you} lúc nào cũng chu đáo...|Uống thuốc rồi ngủ là khỏi thôi.~Vô tâm quá đi mất...~1
3|{you} có hay xem tin nhắn rồi quên rep không?|Riêng {me} lúc nào cũng rep ngay lập tức!~Ưu tiên số một luôn hả? Thích ghê!|Bận quá mới trễ chút, xong việc nhắn liền.~Ừm, nhớ báo trước kẻo {me} lo nha.|Hay quên lắm, lười nhắn.~Bị bơ tin nhắn buồn lắm biết không!~1
3|{me} nghe bảo mùa đông đeo chung một chiếc khăn ấm lắm...|Hôm nào lạnh mình thử quàng chung nhé!~Áa ngại nhưng mà... muốn thử ghê!|Nhường hẳn chiếc khăn ấm nhất cho {me}.~Quàng chung cho ấm cả hai chứ!|Vướng víu lắm, đi hay bị vấp.~Chẳng hiểu ý gì hết trơn...~1
3|{you} có sợ mất đi một người quan trọng không?|Có, nên luôn trân trọng từng phút bên {me}.~...Đừng bao giờ rời xa {me} nha.|Sợ chứ, nên không bao giờ làm người đó buồn.~Nghe trưởng thành và ấm áp lắm luôn.|Mất thì tìm người mới.~...Thế {you} định tìm người mới thay {me} à?~4
3|Tự dưng hôm nay {me} muốn được ôm một cái thật chặt...|Lại đây, ôm trọn {me} vào lòng luôn!~Ấm quá... mùi trên người {you} dễ chịu ghê.|Ôm nhẹ vỗ lưng cho hết mệt nhé.~Cảm ơn {you}, sạc đầy pin luôn rồi!|Đang nóng, ôm làm gì.~...Không cần nữa!~1
3|Nếu có bạn nữ khác nhờ {you} chở về, {you} có chở không?|Từ chối thẳng, yên sau chỉ dành cho {me}!~Nói được làm được nha, 100 điểm!|Bảo bạn đó tự bắt xe cho tiện.~Chuẩn luôn, phải giữ khoảng cách chứ!|Giúp bạn bè thôi mà, chở chút có sao.~...Thử chở cô ta đi xem chuyện gì xảy ra.~4
3|Khi {me} nhìn chằm chằm vào mắt {you}, có ngại không?|Hơi xao xuyến vì mắt xanh xám của {me} đẹp quá.~Đừng nhìn lại kiểu đó làm {me} đỏ mặt mất!|Không ngại, còn muốn nhìn mãi cơ.~Thi xem ai chớp mắt trước nha~|Thấy kỳ cục, đừng nhìn nữa.~...Ừ, không nhìn nữa.~1
3|{me} mua hai móc khóa đôi hình mèo, tặng {you} một cái nè!|Treo ngay lên balo để ai cũng thấy!~Vui quá, hai đứa có đồ đôi rồi nha!|Cất giữ thật kỹ không làm mất đâu.~Cảm ơn {you} đã thích nó!|Trẻ con quá, ngại treo lắm.~Hức... {me} đã chọn kỹ lắm mà...~2
3|Một cô gái hơi chiếm hữu một chút có đáng sợ không?|Không hề, chứng tỏ người đó rất quan tâm mình.~Thật sao... {me} cứ sợ làm {you} mệt...|Miễn là hai đứa chia sẻ thật lòng là được.~Ừm, {me} sẽ cố nói thẳng thắn hơn.|Đáng sợ lắm, ai chịu nổi sự kiểm soát.~...{me} hiểu rồi.~2
3|Lỡ một ngày hai đứa cãi nhau to thì sao?|Không bao giờ bỏ đi, ngồi lại ôm nhau làm hòa.~Hứa nhé, {me} sợ nhất chiến tranh lạnh...|Nhường {me} trước rồi nói chuyện sau.~Biết điều lắm luôn, cho điểm cộng!|Ai sai người đó tự xin lỗi.~Cứng nhắc quá đi à...~1
3|{me} thấy {you} càng ngày càng đẹp trai ra hay sao ấy?|Chắc tại ở cạnh người xinh nên thơm lây!~Xì, khéo nịnh ghê cơ!|Vậy {me} nhớ giữ kỹ kẻo bị cướp mất nha.~Hứ, ai dám đụng là biết tay {me} liền!|Mắt {me} có vấn đề rồi.~Khen thật lòng mà bảo mắt có vấn đề!~1
3|Chiều nay đi nhà sách mua bút màu vẽ chân dung nhau không?|Đi liền, vẽ {me} siêu lung linh luôn!~Hì hì cấm vẽ {me} xấu nha!|Được đấy, tiện mua thêm truyện tranh.~Chuẩn gu luôn!|Không biết vẽ, chán lắm.~Vẽ xấu mới vui chứ bộ...~1
3|{you} có giấu {me} chuyện gì không?|Chẳng giấu gì hết, có gì cũng kể {me} nghe.~Tốt lắm, thành thật là số một!|Chỉ giấu quà bất ngờ sắp tặng thôi!~Áa tò mò quá, bật mí xíu đi!|Ai chẳng có bí mật riêng.~...Bí mật liên quan đến cô gái nào khác à?~4
3|Nếu {me} buồn ngủ gục trên vai {you} ở rạp phim thì sao?|Ngồi yên không nhúc nhích cho {me} ngủ ngon.~Dịu dàng hết phần thiên hạ luôn á!|Đắp áo khoác lên vai cho khỏi lạnh.~Ấm áp quá, muốn ngủ liền luôn!|Đập vai gọi dậy xem tiếp, phí vé.~Tiếc tiền vé hơn cả {me} luôn hả?!~5
3|{me} vừa tập được điệu nhảy dễ thương trên mạng nè!|Nhảy cho xem đi, vỗ tay cổ vũ hết mình!~Hihi ngại lắm nhưng riêng {you} thì được!|Quay chung một clip đôi luôn cho vui!~Ý tưởng đỉnh quá, vào khung hình nào!|Thôi mấy trend đó xàm lắm.~...Biết thế không khoe nữa.~1
3|Trời lạnh rồi, tay {me} cứ lạnh ngắt như đá ấy...|Đưa đây, đút chung vào túi áo cho ấm ngay.~Tay {you} ấm sực luôn, thích ghê!|Cầm cốc cacao nóng cho ấm tay nhé.~Cảm ơn {you}, tâm lý quá!|Mặc thêm găng tay vào.~Đeo găng sao nắm tay được...~1
3|{you} có thấy dạo này mình đi đâu cũng có nhau không?|Hy vọng sau này mãi mãi vẫn như vậy.~Tim đập thình thịch luôn rồi này...|Vì đi với {me} là vui nhất mà!~Hihi {me} cũng thấy vậy đó!|Chắc tại cùng rảnh thôi.~...Chỉ vậy thôi sao?~1
3|Hôm nay đi qua tiệm hoa thấy bó hoa tường vi đẹp xỉu!|Tặng {me} hẳn bó to hơn nữa nhé!~Áaa cảm ơn {you}, hạnh phúc quá!|Hôm nào mình ra vườn hoa chụp ảnh nha.~Chốt kèo luôn!|Hoa vài hôm héo, mua đồ ăn sướng hơn.~Con gái ai chẳng thích được tặng hoa...~1
3|{me} sợ nhất yêu ai đó quá nhiều rồi bị phản bội...|Không bao giờ phản bội, chỉ có duy nhất {me} thôi.~...Nghe muốn khóc vì hạnh phúc luôn á.|Tình cảm chân thành luôn được đáp lại trọn vẹn.~Cảm ơn luôn cho {me} cảm giác an toàn.|Yêu phải chấp nhận rủi ro chứ.~...Nếu phản bội thì đừng trách {me} đáng sợ.~4
3|{you} chấm độ dễ thương của {me} mấy điểm trên 10?|1000/10, vượt khung chấm điểm luôn!~Phóng đại quá nhưng mà thích!|9.9 điểm, trừ 0.1 vì dễ thương quá làm mất tập trung.~Trời đất thả thính mượt thế!!|Chắc khoảng 6 điểm.~Hứ, 6 điểm thì đi tìm người 10 điểm đi!~1
5|{you} ơi, {me} thích cảm giác được {you} xoa đầu lắm...|Lại đây, xoa đầu cả ngày cũng được!~Dễ chịu như mèo con được vuốt lông ấy~|Ngoan là thưởng xoa đầu với hôn má nha.~Thế {me} sẽ ngoan suốt ngày luôn!|Xoa nhiều rụng tóc đấy.~Phá mood quá đi mất!~1
5|Trong điện thoại {you} lưu tên {me} là gì thế?|Lưu là 'Bé Bông yêu nhất 💖' luôn!~Aaa cho {me} xem với, dễ thương xỉu!|Lưu là 'Nóc nhà' cho oai!~Hihi biết ai là chủ rồi đấy nha!|Lưu mỗi chữ Vi thôi.~Nhạt nhẽo thế, đổi tên dễ thương đi!~1
5|Nếu {me} nũng nịu đòi cõng vì mỏi chân thì sao?|Nhảy lên lưng ngay, cõng đi khắp phố luôn!~Sướng nhất quả đất!! {you} khỏe ghê!|Cõng về tận cửa nhà luôn chứ sợ gì.~Vòng tay ôm cổ {you} ấm quá đi~|Tự đi bộ cho khỏe chân.~Hứ, chẳng chiều {me} chút nào!~1
6|{you} thích {me} hôn vào má hay hôn môi hơn?|Hôn đâu cũng thích, nhưng hôn môi gây nghiện nhất.~Ưm... nói thẳng thế làm đỏ hết mặt rồi!|Hôn má dễ thương, hôn môi tim đập loạn xạ.~Vậy... thưởng cho cả hai luôn nhé~|Hôn đâu chẳng giống nhau.~Đồ vô tâm, không thèm hôn nữa!~1
6|Đừng giấu {me} mật khẩu điện thoại nha, chỉ muốn yên tâm thôi...|Cài luôn vân tay của {me} vào máy cho yên tâm!~Hì hì {me} tin {you} nhất trên đời luôn!|Của {me} hết, muốn xem lúc nào cũng được.~Cảm ơn luôn cho {me} cảm giác an toàn.|Quyền riêng tư, không cho đâu.~...Đang giấu con nào trong máy đúng không?~4
6|Giữa {me} và game, {you} chọn cái nào?|Chọn {me} không cần nghĩ, game tắt ngay!~Chuẩn câu trả lời giữ mạng luôn nha, hihi!|Kéo {me} vào chơi chung để có cả hai!~Thông minh đấy, nhớ gánh {me} nha!|Đang dở trận phải chọn game trước.~...Đi mà yêu cái máy tính đi!~5
6|Sau này hai đứa có căn nhà nhỏ nuôi đầy mèo với chó nha?|Chắc chắn rồi, thêm cả vườn hoa tường vi trước sân!~Nghĩ thôi đã hạnh phúc muốn rớt nước mắt...|Có hẳn phòng riêng bày đầy tủ đồ xinh cho {me}!~Nghe như mơ ấy, cùng cố gắng nha!|Chuyện tương lai xa lắm, nói trước bước không qua.~...Không nghĩ tới tương lai với {me} sao?~2
6|{you} ơi, ôm {me} một cái đi, tự dưng thấy nhớ quá...|Ôm chặt thật chặt không cho thoát luôn!~Mùi của {you} làm {me} bình yên lắm.|Vừa ôm vừa thơm lên mái tóc thơm mùi đào.~Ưm~ đừng làm {me} nhột mà...|Đang ngay trước mặt mà nhớ gì.~Ở ngay trước mặt vẫn nhớ được chứ bộ...~1
6|{me} mặc áo sơ mi rộng của {you} có đáng yêu không?|Siêu đáng yêu, muốn ôm về nhà giấu luôn!~Của {you} cũng là của {me} hết nha~|Thơm mùi hai đứa hòa vào nhau thích cực.~Hihi {me} giữ luôn không trả đâu!|Rộng thùng thình lôi thôi quá.~Hứ, trả lại áo cho {you} đấy!~1
6|Nếu {me} hỏi {you} có yêu {me} không 10 lần một ngày thì sao?|Trả lời 'Có, yêu rất nhiều' đủ 100 lần luôn!~Ngọt đến sâu răng luôn rồi nè!!|Mỗi lần hỏi là trả lời bằng một nụ hôn!~Áa thế {me} phải hỏi cả ngày mất thôi~|Hỏi một lần thôi, hỏi nhiều nhạt.~Hức... {you} chán {me} rồi đúng không?~2
6|Đi ngoài đường nhớ lúc nào cũng đi phía ngoài chắn xe cho {me} nha.|Luôn bảo vệ {me} ở phía trong an toàn nhất.~Cảm giác được che chở thích thật sự!|Còn nắm chặt tay không rời nửa bước.~Đi cạnh {you} chẳng sợ gì hết!|Tự nhìn đường đi là được rồi.~Vô tâm vừa thôi chứ...~1
6|Sau này già đi tóc bạc hết rồi {you} còn khen {me} xinh không?|Lúc đó vẫn là bà cụ đáng yêu nhất quả đất!~Lúc đó mình vẫn đi ăn kem đào cùng nhau nha!|Vẫn nắm tay đi dạo Hồ Tây như hồi 17 tuổi.~Lãng mạn quá trời luôn á...|Già rồi ai mà xinh nổi.~Hứ, đồ không biết nói lời ngọt ngào!~1
6|Hôm nay kỷ niệm thêm một ngày bên nhau, thưởng {me} gì đi!|Thưởng ly trân châu đường đen + 10 cái hôn!~Quá hời luôn!! Nhận thưởng ngay lập tức!|Thưởng mua bộ váy {me} thích nhất trong tủ đồ!~Tuyệt vời nhất quả đất luôn!!|Ngày nào chẳng giống ngày nào.~...Thôi không cần thưởng nữa.~1
6|Tối nay gọi video nói chuyện tới khi {me} ngủ nhé?|Bật máy gọi xuyên đêm trông {me} ngủ luôn.~Nghe giọng {you} chắc ngủ ngon mơ đẹp lắm!|Gọi một tiếng rồi dỗ {me} đắp chăn đi ngủ.~Dạ, yêu {you} nhất!|Hao pin lắm, nhắn tin thôi.~Tiếc cục pin hơn cả {me}...~1
7|Nếu một ngày {me} tủi thân bật khóc không rõ lý do...|Ôm {me} vào lòng lau nước mắt rồi nghe kể hết.~Chỉ cần cái ôm là bao tủi thân tan biến hết.|Mua bánh ngọt dỗ dành đến khi cười mới thôi.~Được cưng chiều thế này hư mất thôi~|Không có lý do thì khóc làm gì.~Hức... {you} chẳng thương {me}...~2
7|Đi biển lần tới hai đứa mặc đồ đôi màu trắng nhé?|Chốt đơn luôn, chụp trăm tấm ảnh sống ảo!~Chắc đẹp lung linh luôn á!|Mặc đồ đôi cho cả bãi biển biết mình là một cặp!~Đánh dấu chủ quyền cực mạnh!|Mặc đồ đôi ngại lắm.~Có gì mà ngại chứ, {me} thích mà...~1
7|Tai {you} có đỏ khi {me} nói nhớ {you} không?|Đỏ rực luôn rồi nè, tại {me} nói ngọt quá!~Dễ thương quá đi, cho {me} sờ tai xíu!|Tim còn đập mạnh hơn cả tai đỏ nữa.~Cả hai đứa cùng đỏ mặt luôn rồi nè!|Bình thường, quen rồi.~Quen rồi tức là hết rung động à?!~4
7|{me} nấu nồi canh nấm nhưng lỡ hơi mặn một xíu...|Ngon lắm, công sức của {me} nên ăn hết sạch!~Cảm ơn không chê, lần sau {me} nêm chuẩn hơn!|Thêm chút nước ấm là vừa miệng ngay, giỏi lắm!~Hihi may quá tưởng bị chê rồi chứ!|Mặn thế này sao nuốt nổi.~Hức... {me} đứng bếp cả tiếng đồng hồ...~2
7|{you} có bao giờ hối hận vì đã cưa đổ {me} không?|Quyết định hạnh phúc nhất cuộc đời luôn!~Nghe muốn nhào vào ôm chặt mãi thôi!|Chỉ tiếc là không gặp {me} sớm hơn.~Sến quá nhưng tim tan chảy rồi nè...|Đôi lúc cũng hơi mệt.~...Thế {you} muốn giải thoát à?~4
7|Đang đi dạo mà {me} bị tuột dây giày thì sao?|Ngồi xuống buộc lại dây giày hình chiếc nơ cho {me}!~Ôi trời ơi sao dịu dàng thế này chứ!!|Đỡ tay khỏi ngã rồi buộc hộ nha.~Cảm ơn {you}, hạnh phúc quá đi!|Nhắc {me} tự cúi xuống buộc.~Ừm, {me} tự buộc được mà...~1
7|{me} rất sợ bị so sánh với người cũ hay người khác...|Trong mắt chỉ có duy nhất một mình {me}!~...Cảm ơn nhiều lắm, {me} tin tưởng hoàn toàn.|Quá khứ không quan trọng, tương lai đều là {me}.~Ấm lòng thật sự luôn á...|Đừng nhạy cảm quá, có ai so sánh đâu.~{me} chỉ muốn nghe một câu trấn an thôi mà...~2
8|Tối nay trước khi ngủ {me} muốn nghe lời khen đặc biệt!|{me} là món quà ngọt ngào nhất đời {you}.~Đỏ mặt tới mang tai luôn rồi... yêu nhất!|Mỗi ngày cạnh {me} đời đẹp hơn gấp trăm lần.~Hì hì tối nay chắc cười trong mơ mất!|Hôm nay {me} ăn rất khỏe.~Ơ kìa!! Khen kiểu gì thế hả?!~1
8|Nếu {me} đòi đi ăn kem lúc 10 giờ đêm trời đông thì sao?|Khoác áo ấm rồi chở công chúa đi ăn ngay!~Đỉnh quá trời ơi, yêu {you} nhất quả đất!|Đặt giao tận nhà ăn trong chăn ấm cho khỏi cảm.~Tâm lý quá đi, chuẩn 100 điểm!|Khuya rồi nằm im ngủ đi.~...Hứ, đi ngủ luôn!~1
9|Sau này cưới nhau rồi {you} có còn mua trà sữa cho {me} không?|Ngày nào đi làm về cũng xách một ly về tận tay!~Làm vợ {you} đúng là sướng nhất trên đời!|Học hẳn công thức tự pha trà sữa cho vợ uống mỗi ngày.~Áaa đỉnh nóc kịch trần luôn!!|Cưới rồi tự pha mà uống.~Ơ chưa cưới đã đổi thái độ rồi à?!~5
10|Làm vợ của {you} rồi, {you} thấy có khác lúc mới quen không?|Càng ngày càng yêu và muốn cưng chiều hơn gấp ngàn lần!~Chồng ơi nói thế vợ khóc vì hạnh phúc mất thôi~|Vẫn rung động y hệt ngày đầu tiên gặp mặt.~Hì hì, mãi yêu nhau như thế này nha!|Thấy bớt hồi hộp hơn trước.~Hứ! Tối nay ra sofa ngủ nhé!~5
`.trim().split("\n").map((l,i)=>{const p=l.split("|"),mk=(s,b)=>{const x=s.split("~");return{t:x[0],r:x[1],flag:b?(+x[2]||1):0}};return{id:"ch"+i,lv:+p[0],q:p[1],good:mk(p[2],0),mid:mk(p[3],0),bad:mk(p[4],1)}});

const EVENTS=`
e1|1|any|Quen biết|Bông loay hoay mở nắp chai nước đào mãi không ra, hai má phồng lên cố sức.|Mở nhẹ giúp rồi đưa lại kèm nụ cười.~Oa cảm ơn {you} nhiều nha, tay {me} yếu xìu à!|Mở hộ nhưng trêu 'Yếu như sên thế'.~Hứ! Tại cái nắp vặn chặt quá chứ bộ!|Đứng nhìn bảo 'Cố thêm tí nữa là ra'.~...Đúng là chẳng ga lăng chút nào.~1
e2|1|any|Học tập|Bông vò đầu bứt tai trước bài Toán khó, mắt sắp rưng rưng vì giải mãi sai.|Ngồi xuống giảng từng bước thật dễ hiểu.~Áa hiểu rồi!! Sao {you} giảng hay hơn cả cô giáo thế!|Động viên rồi mua ly trà sữa tiếp sức đã.~Có đồ ngọt vô là não chạy lại liền à!|Bảo 'Bài dễ ợt mà không biết làm'.~Hức... {me} đã cố gắng lắm rồi mà...~2
e3|1|any|Bất ngờ|Bông vô tình trượt chân trên bậc thềm trơn, suýt ngã nhào về phía trước!|Nhanh tay đỡ lấy eo giữ Bông đứng vững.~Úi... tim đập nhanh quá, cảm ơn {you} đỡ kịp!|Kéo tay Bông lại hỏi có trẹo chân không.~May quá không sao, đôi giày hơi trơn...|Giật mình né ra làm Bông ngã ngồi xuống đất.~Á đau quá... sao {you} tránh luôn vậy?!~5
e4|1|any|Trời mưa|Mưa rào đổ xuống đúng lúc tan học, Bông quên mang ô đứng co ro ngoài hiên.|Che ô chung rồi nghiêng hẳn ô sang phía Bông.~Đi sát vào nhé kẻo {you} bị ướt vai mất!|Đứng trú mưa cùng Bông kể chuyện cho đỡ chán.~Có người đợi cùng thấy mưa hết lạnh hẳn!|Chào tạm biệt rồi bung ô đi về trước.~...Để {me} đứng đây một mình luôn à.~1
e5|1|any|Quà nhỏ|Thấy chiếc kẹp tóc ngọc trai rất hợp mái ngố đen của Bông ở tiệm ven đường.|Mua tặng và nhẹ nhàng cài lên tóc cho Bông.~Oa xinh quá!! {you} chọn khéo thật đấy!|Mua tặng kèm câu 'Thấy hợp {me} nên mua'.~Hì hì cảm ơn nhé, {me} đeo suốt luôn!|Kể cho Bông chỗ đó bán đẹp lắm rồi thôi.~Ừm... nghe cũng xinh đó.~1
e6|1|milktea|Quán Trà Sữa|Quán chỉ còn đúng 1 phần trân châu đường đen cuối cùng, cả hai đều thèm.|Nhường luôn cho Bông, mình uống trà đào.~Ngại quá... để {me} chia cho uống thử một ngụm nha!|Gọi ly size L uống chung cho vui.~Ơ uống chung á? Cũng... cũng được nè~|Gọi nhanh giành lấy trước mặt Bông.~...{me} thích món đó nhất mà!~1
e7|1|book|Nhà Sách|Bông kiễng chân với cuốn truyện ở ngăn kệ cao nhất nhưng hụt mất vài phân.|Bước tới phía sau vươn tay lấy xuống đưa Bông.~Ưm... đứng gần quá làm giật mình, cảm ơn nhé!|Trêu 'Chân ngắn thế để lấy hộ cho'.~Này! Tại kệ cao quá chứ không phải lùn!|Bảo Bông tự đi gọi nhân viên lấy giúp.~Ừ... để {me} tự đi gọi.~1
e8|1|bakery|Tiệm Bánh|Bông ăn bánh su kem bị dính một vệt kem trắng ngay khóe môi không hề biết.|Lấy khăn giấy nhẹ nhàng chấm sạch khóe môi giúp.~Á... ngại chết mất, cảm ơn {you} nha!|Cười trêu chỉ lên môi mình ra hiệu Bông tự lau.~Ôi trời dính nãy giờ luôn hả?! Xấu hổ quá!|Chụp ảnh dìm lại rồi cười ha hả.~Xóa ngay!! Sao {you} ác thế hả?!~5
e9|1|any|Chú ý|Bông thấy bạn đang nói chuyện vui vẻ với một bạn nữ khác ở hành lang.|Chủ động giới thiệu Bông và quay sang đi cùng Bông ngay.~Hì hì tự dưng thấy vui hẳn lên luôn á!|Giải thích nhẹ đó chỉ là bạn hỏi bài tập.~À... ừm, {me} đâu có hỏi gì đâu mà!|Bơ Bông luôn để nói chuyện tiếp với bạn kia.~...Đi mà nói chuyện tiếp với cô ta đi.~4
e10|1|any|Gió lạnh|Trời đột ngột trở gió rét, Bông mặc áo mỏng nên hắt xì liền hai cái.|Cởi áo khoác của mình choàng ngay lên vai Bông.~Áo của {you} ấm sực lại thơm nữa... cảm ơn nhiều!|Mua ngay ly sữa nóng đưa Bông ôm ủ tay.~Chu đáo quá đi, đỡ lạnh hẳn rồi!|Bảo 'Đã dặn mặc ấm rồi còn lì'.~Tại sáng nay thấy có nắng chứ bộ...~1
e11|2|any|🐾 Nhặt Mèo Hoang|Đi dạo cùng Bông, hai đứa nghe tiếng 'meo meo' từ bụi cây—một bé mèo con ướt mưa đang run rẩy!|Cùng Bông ôm bé về lau khô và nhận nuôi luôn!~Thật á?! {you} tốt bụng nhất quả đất!! Mình cùng chăm bé nha!~pet|Mua pate cho bé ăn rồi đưa tới trạm cứu hộ.~Cũng may bé không bị đói nữa, thương quá...|Bảo 'Mèo hoang bẩn lắm, đừng chạm vào'.~Hức... bé nhỏ xíu đáng thương thế mà nỡ bỏ đi sao?!~2
e12|2|petcafe|🐾 Cửa Hàng Pet|Đi ngang Pet Shop, Bông dán mắt vào tủ kính nhìn bé mèo chân ngắn vẫy tay.|Dắt Bông vào trong nhận nuôi ngay một bé về làm bạn!~Áaa thật không đấy?! Bông hạnh phúc muốn nhảy cẫng lên luôn!!~pet|Vào chơi với mấy bé cả tiếng rồi chụp hình.~Chơi với mấy bé cưng xỉu luôn, lần sau lại qua nhé!|Kéo Bông đi thẳng bảo 'Nuôi tốn công dọn'.~Chỉ nhìn một xíu thôi mà cũng không cho...~1
e13|2|park|🐾 Cún Con Đi Lạc|Ở góc công viên, một chú cún bông tròn vo chạy lon ton bám lấy gấu váy Bông.|Hỏi quanh không thấy chủ nên cùng Bông nhận nuôi bé luôn!~Cún con thích {me} lắm kìa! Đặt tên cho bé nhé!~pet|Cho cún ăn chút xúc xích rồi chụp ảnh tìm chủ.~Mong bé sớm tìm được nhà mới ấm áp!|Xua tay đuổi chú cún chạy đi chỗ khác.~Sao {you} nỡ đuổi bé như vậy chứ?!~5
e14|2|any|🐾 Hộp Giấy Trước Cổng|Chiều về thấy trước cổng có hộp giấy ghi 'Xin hãy chăm sóc bé thú cưng này'.|Mở hộp ra và đồng ý cùng Bông nhận nuôi bé!~Trời ơi bé nhìn tròn xoe cưng chưa kìa! Cùng chăm nha!~pet|Mang bé vào cho uống sữa ấm trước đã.~Bé uống ngon lành luôn kìa, thương ghê!|Khép cổng đi thẳng coi như không thấy.~Hức... sao {you} lạnh lùng thế...~2
e15|2|garden|🐾 Khách Vườn Hoa|Giữa vườn hoa tulip, một bé mèo nhỏ chui ra cọ đầu vào giày Bông kêu rừ rừ.|Bế lên cho Bông vuốt ve và nhận nuôi bé về nhà!~Bé quấn người cực kỳ luôn á, mang về chăm nha!~pet|Ngồi xuống chụp ảnh Bông với bé mèo cực nghệ.~Bức ảnh đẹp xỉu luôn, gửi cho {me} ngay nha!|Kéo Bông đi sợ mèo làm bẩn vườn hoa.~Bé ngoan lắm mà, có quậy phá gì đâu...~1
e16|2|park|Công Viên|Gian hàng ném phi tiêu công viên có gấu bông hình mèo khổng lồ Bông mê tít.|Chơi hết mình thắng luôn con gấu bông tặng Bông!~Oa siêu đỉnh luôn!! Ôm vừa ấm vừa mềm!|Chơi trượt nhưng mua luôn con gấu nhỏ xinh tặng Bông.~Hì hì có tâm quá đi, {me} thích lắm!|Bảo trò này lừa đảo không trúng đâu, đi về đi.~Thử một lần cho vui cũng không được à...~1
e17|2|park|Vòng Quay|Ngồi vòng quay lên điểm cao nhất, toàn cảnh thành phố lung linh dưới chân.|Nắm nhẹ tay Bông khen cảnh đẹp không bằng người đối diện.~Ở trên cao tim đã đập nhanh giờ còn đập nhanh hơn!|Chụp cho Bông một bức ảnh siêu đẹp bên khung kính.~Đẹp quá trời, lưu làm kỷ niệm nhé!|Rung nhẹ cabin trêu Bông sợ độ cao.~Áa dừng lại!! Đã bảo sợ độ cao rồi mà ác thế?!~5
e18|2|garden|Vườn Hoa|Một chú ong nhỏ bay vo ve gần mái tóc Bông làm em ấy đứng cứng đờ.|Đứng chắn trước mặt, bình tĩnh phẩy nhẹ cho ong bay đi.~Phù... sợ muốn xỉu, cảm ơn vệ sĩ riêng nha!|Kéo tay Bông chạy nhẹ sang luống cẩm tú cầu.~Chạy nhanh ghê, may mà không bị đốt!|Hét to lên còn hoảng hơn cả Bông.~Ủa ai bảo vệ ai đây trời...~1
e19|2|garden|Vườn Hoa|Bông đang ngắm hoa tulip hồng, nắng chiếu lên má bánh bao đẹp ngỡ ngàng.|Cài bông hoa nhỏ lên vành tai Bông và khen dịu dàng.~Cảm giác như công chúa trong vườn cổ tích ấy!|Đứng im ngắm say đắm tới khi Bông quay lại bắt gặp.~Ơ nhìn gì mà đắm đuối thế, ngại chết mất~|Giục đi nhanh lên trời nắng nóng quá.~Mới ra được năm phút đã kêu nóng rồi...~1
e20|2|milktea|Quán Trà Sữa|Nhân viên làm nhầm đường khiến ly trà sữa của Bông hơi bị đắng.|Nhẹ nhàng ra quầy đổi lại ly mới ngọt đúng gu cho Bông.~Cảm ơn {you}, {me} ngại nói với nhân viên lắm!|Đổi ly ngọt của mình cho Bông uống luôn.~Ơ thế {you} uống ly đắng à? Thương ghê luôn!|Bảo 'Uống đại đi, ít đường cho đỡ mập'.~...Không uống nữa.~1
e21|2|bakery|Tiệm Bánh|Tiệm bánh có lớp tự trang trí bánh kem mini 30 phút cho hai người.|Đăng ký ngay cùng Bông vẽ hình mèo con lên bánh!~Bánh của hai đứa dễ thương nhất tiệm luôn!|Chấm nhẹ chút kem hồng lên chóp mũi Bông trêu.~Áa chơi ăn gian nha! Đứng im cho {me} trả thù!|Bảo rườm rà, mua sẵn một cái về cho nhanh.~Tự làm cùng nhau mới có kỷ niệm chứ...~1
e22|2|book|Nhà Sách|Góc văn phòng phẩm có bộ bút nhớ pastel và sticker mèo con siêu dễ thương.|Mua tặng Bông để trang trí sổ tay và vở học.~Áa đúng thứ {me} mê nhất! Cảm ơn nhiều nha!|Cùng chọn hai quyển sổ đôi để viết nhật ký chung.~Mỗi lần đi chơi mình viết lại vào đây nhé!|Kéo đi bảo mua về chẳng dùng tới đâu.~Đẹp thế kia mà...~1
e23|2|any|Mất Điện|Khu phố đột ngột mất điện tối om, Bông sợ bóng tối khẽ gọi tên bạn run rẩy.|Bật đèn flash dịu, nắm tay Bông kể chuyện vui cho hết sợ.~Có giọng {you} ở đây {me} hết sợ bóng tối rồi...|Thắp nến thơm hương đào tạo không khí ấm áp.~Mất điện mà lãng mạn như quán acoustic vậy!|Hù một cái trong bóng tối để trêu Bông.~Áaaa!! Không vui chút nào hết, đừng lại gần {me}!!~5
e24|3|any|⚠️ Phát Hiện Tim Ảnh|Bông vô tình thấy tài khoản của bạn vừa thả tim ảnh một hotgirl mặc đồ quyến rũ!|Xin lỗi ngay, bỏ tim trước mặt Bông và khẳng định chỉ thích Bông.~...Lần này tạm tin đấy. Lần sau giận cả tuần luôn!|Dỗ ngọt: 'Lỡ tay trượt thôi, không ai xinh bằng {me}'.~Hứ, lần sau lướt cẩn thận cái ngón tay vào!|Cãi lại: 'Thả tim xã giao thôi có gì mà làm quá!'~...Ảnh cô ta đẹp lắm đúng không? Đi mà ngắm tiếp đi.~4
e25|3|any|⚠️ Tin Nhắn Lạ|Điện thoại bạn hiện tin nhắn một cô bạn cũ rủ tối nay đi cà phê riêng ngay trước mặt Bông.|Nhắn từ chối ngay: 'Tối nay bận đi với người quan trọng rồi'.~Hì hì xử lý đẹp 10/10 luôn nha!|Mở tin nhắn cho Bông xem và hỏi ý kiến Bông.~Cảm ơn {you} đã minh bạch với {me} nhé.|Úp vội điện thoại xuống bàn lảng sang chuyện khác.~...{you} đang giấu {me} chuyện gì với cô ta?~4
e26|3|aquarium|Thủy Cung|Trong đường hầm thủy cung xanh huyền ảo, hai người đứng ngắm đàn cá bơi qua.|Đứng sát bên, khẽ chạm ngón út vào tay Bông.~Ưm... tay {you} ấm quá, đừng bỏ ra nha...|Kể mấy sự thật thú vị về đại dương cho Bông nghe.~Ơ cái gì {you} cũng biết hết vậy, giỏi ghê!|Cắm cúi bấm điện thoại chẳng ngắm cá cùng Bông.~...Đi chơi với {me} chán lắm hả?~1
e27|3|aquarium|Thủy Cung|Khu vực sứa phát sáng tối mờ ảo, Bông đứng sát bên vai thì thầm đẹp như mơ.|Kéo Bông lại gần khẽ hôn lên mái tóc thơm đào.~Á... trong tối đừng đánh úp thế chứ, đỏ mặt rồi!~kiss|Chụp bóng ngược sáng đôi cực nghệ cho hai đứa.~Tấm này lãng mạn như poster phim vậy!|Bật đèn flash chụp làm bảo vệ nhắc nhở.~Xấu hổ quá đi, ở đây cấm đèn flash mà...~1
e28|3|mall|TTTM Photobooth|Hai đứa vào buồng chụp ảnh Hàn Quốc với đủ loại bờm tai mèo, kính xinh.|Đeo bờm tai thỏ đôi với Bông và hôn má bất ngờ ở tấm cuối!~Áa tấm cuối chơi ăn gian nha!! Nhưng đẹp cực kỳ!~kiss|Cùng làm dáng chu môi thả tim siêu đáng yêu.~In ra hai bản, mỗi đứa giữ một tấm trong ví nhé!|Đứng khoanh tay mặt lạnh chẳng chịu tạo dáng.~Chụp ảnh đôi mà mặt như đi đòi nợ vậy trời...~1
e29|3|petcafe|🐾 Thi Ảnh Pet|Cà phê mèo tổ chức thi chụp ảnh cùng thú cưng nhận phiếu ăn bánh miễn phí!|Hào hứng cùng Bông tạo dáng dễ thương chụp ảnh ngay!~Trúng giải rồi!! Đúng là cặp bài trùng ăn ý nhất!|Nhường Bông chụp một mình cho thật lung linh.~Cảm ơn thợ ảnh có tâm nhất quả đất nha!|Ngại chốn đông người nên từ chối.~Tiếc ghê, phiếu bánh ngọt ngon lắm đó...~1
e30|3|any|🐾 Thú Cưng Dỗi|Bé thú cưng hôm nay nằm quay mông lại vì hai đứa mải chơi quên mua súp thưởng.|Cùng Bông mua ngay món ngon và xoa bụng dỗ bé.~Hihi hai đứa y hệt bố mẹ trẻ dỗ con vậy!|Bắt chước tiếng kêu của bé chọc Bông bật cười.~Trời ơi nhìn {you} diễn hài mắc cười muốn xỉu!|Bảo 'Cho nó nhịn một bữa cho chừa'.~Ác thế! Bé đói tội nghiệp mà!~1
e31|3|nightmkt|🐾 Corgi Bán Hàng|Chợ đêm có quầy phụ kiện với chú chó Corgi đeo kính râm siêu ngầu canh quầy.|Mua ngay chiếc kẹp xinh ở quầy đó ủng hộ bé Corgi!~Vừa có kẹp đẹp vừa được sờ mông đào bé Corgi!|Cười tít mắt cùng Bông khen bé Corgi dễ thương.~Sau này mình cũng mua kính râm cho pet nhà mình nha!|Đi lướt qua chẳng thèm nhìn.~Ơ chưa kịp nhìn kỹ chú Corgi mà...~1
e32|3|any|Cài Dây An Toàn|Lên xe đi chơi, Bông loay hoay mãi khóa dây an toàn hơi bị kẹt.|Nghiêng người qua giúp Bông thắt dây ở khoảng cách cực gần.~Ưm... gần quá làm {me} nín thở luôn rồi nè...|Chỉnh lại khóa dây rồi xoa đầu bảo cẩn thận.~Cảm ơn nhé, cái khóa này cứng đầu thật!|Giục 'Lẹ lên xe phía sau bấm còi kìa!'~Cuống hết cả lên rồi, đừng quát {me} chứ...~1
e33|3|any|Trú Mưa Tạp Hóa|Hai đứa trú mưa ở hiên tiệm tạp hóa nhỏ, gió tạt hơi lạnh.|Mua hai hộp sữa nóng ở tiệm đưa Bông một hộp ủ tay.~Ấm quá đi, trú mưa kiểu này cũng thú vị ghê!|Chơi trò oẳn tù tì búng trán nhẹ cho đỡ chán.~Haha {me} thắng rồi nha, không được búng đau đâu!|Đứng im bấm điện thoại chẳng nói câu nào.~Im ắng khó xử quá đi mất...~1
e34|3|any|Bị Chen Hàng|Một người lạ vô duyên chen ngang hàng mua đồ còn lườm làm Bông sợ rụt cổ lại.|Đứng chắn trước mặt Bông, yêu cầu người kia xếp hàng đúng luật.~Ngầu quá đi mất!! Cảm ơn bênh vực {me} nhé!|Nắm tay kéo Bông ra sau lưng mình cho an toàn.~Có {you} ở đây {me} chẳng sợ ai hết!|Kéo Bông nhường luôn rồi trách đứng chắn đường.~Rõ ràng người ta chen hàng trước mà...~2
e35|4|any|⚠️ Đến Muộn Hẹn|Bạn bị kẹt xe đến chỗ hẹn trễ 25 phút, Bông đứng cúi đầu bóc da môi đầy tủi thân.|Chạy tới ôm nhẹ, xin lỗi chân thành và đưa ly trà sữa đường đen mua dọc đường.~Hức... tưởng {you} quên luôn hẹn với {me} rồi chứ...|Xin lỗi rối rít, giải thích rõ và hứa đãi bữa ngon chuộc lỗi.~Lần sau nhớ nhắn trước nha, đợi một mình tủi lắm.|Cáu ngược: 'Kẹt xe chứ có cố tình đâu mà mặt nặng mày nhẹ!'~Hức... đứng đợi gần nửa tiếng còn bị mắng...~2
e36|4|any|⚠️ Quên Lời Hứa|Bông buồn thiu nhắc khéo bạn đã quên lời hứa hôm nay đi ăn kem đào cùng em ấy.|Nhận lỗi ngay lập tức và dắt Bông đi ăn liền bây giờ!~Hì hì biết sai sửa ngay thì {me} tha cho đó!|Xin lỗi chân thành và hứa bù gấp đôi tối nay.~Nhớ móc ngoéo đấy, không được quên nữa đâu!|Cười trừ bảo 'Có cây kem thôi mà nhớ dai thế'.~...Vấn đề là {you} không để tâm lời {me}.~1
e37|4|any|⚠️ So Sánh Vô Tình|Trong lúc trò chuyện, bạn lỡ khen một bạn nữ khác học giỏi khéo tay. Bông bỗng im bặt.|Nhận ra ngay, nắm tay Bông khen nét đáng yêu độc nhất của riêng Bông.~Thật chứ... {me} hay tự ti nên dễ tủi thân lắm.|Đổi giọng ngay: 'Nhưng không ai dễ thương bằng bé Bông ở đây!'~Xì, dẻo miệng chữa cháy nhanh ghê!|Khen thêm vài câu nữa vì nghĩ chẳng có gì to tát.~...Cô ta giỏi thế sao không đi tìm cô ta luôn đi?~4
e38|4|any|🐾 Ghen Với Pet|Bông mải ôm bé thú cưng hôn chụt chụt cả buổi quên luôn bạn đang ngồi bên cạnh.|Giả vờ dỗi: 'Thế còn người ngồi cạnh không được hôn à?'~Hihi ghen với cả thú cưng luôn hả? Thưởng một cái nè!~kiss|Cười dịu dàng ngồi vuốt đầu cả Bông lẫn thú cưng.~Ấm áp quá, cảm giác như một gia đình nhỏ vậy!|Càu nhàu bế bé thú cưng thả ra ngoài phòng.~Ơ kìa sao lại đối xử với bé thế?!~5
e39|4|any|🐾 Pet Bị Ốm|Bé thú cưng hơi lười ăn, Bông lo lắng đến mức mắt đỏ hoe sợ bé bị ốm.|Trấn an Bông rồi lập tức đưa bé đi thú y kiểm tra.~May quá bác sĩ bảo chỉ hơi đầy bụng, cảm ơn {you}!|Tìm hiểu kỹ chế độ ăn và nấu ức gà hấp cho bé.~Bé chịu ăn rồi kìa! Giỏi quá đi!|Bảo 'Động vật tự khỏi được, lo hão'.~Hức... {you} chẳng hiểu nỗi lo của {me}...~2
e40|4|park|🐾 Đuổi Theo Bướm|Dắt thú cưng đi công viên, bé đuổi theo con bướm chạy tuột ra bãi cỏ xa.|Chạy theo bế bé về thật nhanh không để Bông mệt.~Phù may quá, bé chạy nhanh như tên lửa ấy!|Cùng Bông vừa chạy vừa cười đuổi theo bé khắp bãi cỏ.~Mệt đứt hơi nhưng vui quá trời luôn!|Đứng la mắng Bông vì không giữ dây kỹ.~Hức... tay {me} bị tuột chứ có cố ý đâu...~2
e41|4|westlake|Hồ Tây|Hoàng hôn nhuộm tím Hồ Tây, gió thổi tóc dài Bông bay lòa xòa che mặt.|Đưa tay vén từng lọn tóc ra sau tai cho Bông thật dịu dàng.~Ưm... tay {you} chạm vào tai nhột nhưng thích lắm...|Đưa dây buộc tóc dự phòng bạn luôn mang theo cho Bông.~Trời ơi chu đáo thế, sao có cả dây buộc tóc vậy?!|Cười trêu trông tóc bay như ma nữ.~Hứ! Chọc quê người ta là giỏi!~1
e42|4|westlake|Hồ Tây|Bác bán hàng rong đi qua bán bánh tôm nóng hổi và kem cốm ven hồ.|Mua cả bánh tôm lẫn hai cây kem cốm cùng ngồi ghế đá ăn.~Vừa ngắm hồ vừa ăn vặt kiểu này chill hết nước chấm!|Mua kem cốm rồi chia cho Bông phần ngon nhất.~Thơm mùi cốm non cực kỳ luôn á!|Chê đồ vỉa hè không sạch nên không mua.~Ăn thử một lần vui mà...~1
e43|4|nightmkt|Chợ Đêm|Chợ đêm đông chen chúc, có người đi ngược chiều suýt va mạnh vào vai Bông.|Vòng tay kéo Bông nép sát vào lòng mình chắn cho em ấy.~Đi giữa đám đông ở trong vòng tay {you} an toàn lắm...|Nắm chặt tay Bông dẫn lách sang góc phố thoáng hơn.~Không được buông tay kẻo lạc mất {me} nhé!|Đi nhanh tuột lên trước bỏ Bông kẹt lại phía sau.~Hức... đông thế này mà đi đâu mất tiêu luôn...~2
e44|4|any|Bí Mật Nhật Ký|Bông lỡ làm rơi quyển sổ nhỏ có vẽ hình bạn kèm rất nhiều trái tim xung quanh.|Cười dịu dàng nhặt lên đưa lại: 'Vẽ đẹp lắm, giữ bí mật cho nhé'.~Áaa ngại muốn độn thổ luôn rồi!! Đừng cười mà!!|Trêu nhẹ: 'Hóa ra trong lòng {me} mình đẹp trai thế này cơ à?'~Xì!! Trả sổ đây không cho xem nữa đâu!|Cười lớn đọc to dòng chữ bên trong trêu chọc.~Trả lại đây ngay!! Đáng ghét quá đi!!~5
e45|4|any|Đói Nửa Đêm|11 giờ đêm Bông nhắn tin than bụng kêu rột rột thèm mì cay Hàn Quốc quá.|Đặt giao ngay bát mì nóng hổi kèm trà sữa tận cửa cho Bông!~Trời đất ơi cứu tinh cuộc đời!! Ngon xỉu luôn!|Gọi video cùng nhau nấu mì gói ăn khuya trực tuyến!~Ăn khuya chung qua màn hình vui quá trời!|Mắng 'Khuya rồi ăn cho mập như heo à'.~...Hứ, đi ngủ đây!~1
e46|4|any|Hiểu Lầm Bạn Thân|Bông buồn vì cãi vã nhỏ với cô bạn thân lâu năm, mắt rưng rưng sắp khóc.|Lắng nghe Bông tâm sự hết rồi khuyên nhẹ cách làm hòa.~Nói ra nhẹ lòng hẳn, cảm ơn luôn lắng nghe!|Ôm vỗ vai rồi mua kem đào dỗ cho Bông bình tĩnh lại.~Ăn xong bình tĩnh lại {me} sẽ nhắn tin xin lỗi bạn ấy.|Bảo 'Nghỉ chơi luôn đi cho gọn'.~Bạn thân mười mấy năm chứ có phải người dưng đâu...~1
e47|5|any|⚠️ Tin Đồn Chuyển Đi|Có tin đồn bạn sắp chuyển đi xa, Bông nghe xong hoảng loạn nhắn tin dồn dập run rẩy.|Qua gặp trực tiếp ngay, nắm chặt tay trấn an không đi đâu hết.~Hức... may quá, {me} sợ muốn ngất luôn ấy...|Chụp ảnh xác nhận tin đồn vịt và dỗ giọng cực ấm áp.~Làm hết hồn à, cấm bỏ rơi {me} nhé!|Trả lời cụt lủn 'Tin vịt đấy' rồi tắt máy đi chơi.~...{me} lo muốn chết mà trả lời lạnh nhạt thế.~2
e48|5|mall|⚠️ Bị Xin Số|Trong TTTM, lúc bạn mua nước quay lại thấy một anh chàng lạ đang xin số làm Bông lúng túng.|Bước tới đứng ngay cạnh, khoác vai tự nhiên và đưa nước cho Bông.~Phù... cảm ơn {you} ra kịp, người ta cứ hỏi mãi sợ ghê!|Lịch sự bước vào kéo tay Bông đi bảo hai đứa đang vội.~Đi nhanh đi, có {you} bên cạnh yên tâm hẳn!|Đứng từ xa nhìn xem Bông tự xử lý thế nào.~Thấy {me} lúng túng thế mà cứ đứng trơ ra nhìn à?!~5
e49|5|any|⚠️ Album Ảnh Cũ|Bông tò mò muốn xem album ảnh điện thoại bạn xem còn giữ ảnh người cũ không.|Đưa điện thoại xem thoải mái, trong máy chỉ toàn ảnh của Bông!~Hì hì toàn ảnh dìm với ảnh xinh của {me} không à, duyệt!|Nói thật đã xóa sạch quá khứ từ lâu, chỉ có hiện tại thôi.~Nghe vậy {me} tin tưởng {you} lắm!|Giật lại điện thoại bảo 'Đừng kiểm soát quá đáng'.~...Trong máy còn giữ ảnh ai mà phải giật lại thế?~4
e50|5|beach|Bãi Biển|Sóng biển bất ngờ đánh mạnh làm ướt hết gấu váy Bông, em vừa giật mình vừa bật cười.|Cười tươi nắm tay Bông chạy dọc bờ cát đùa với sóng!~Haha mát quá đi!! Đừng té nước lên mặt {me} nha!|Cõng Bông lên cao khỏi con sóng tiếp theo!~Úi trời ơi cao quá, ôm chặt cổ {you} đây!|Phàn nàn bảo đã dặn đứng xa mép nước rồi.~Đang vui mà cứ cằn nhằn hoài...~1
e51|5|beach|Đêm Sao Biển|Tối bên bờ biển lộng gió, bầu trời đầy sao lấp lánh không một gợn mây.|Ngồi sát bên đắp chung chiếc áo khoác, khẽ tựa đầu vào nhau.~Khoảnh khắc này muốn giữ mãi trong tim luôn á...|Chỉ chòm sao sáng nhất bảo nó sáng như mắt Bông.~Ngọt ngào chết mất thôi~|Bảo lạnh rồi đòi về phòng sớm.~Chưa kịp ước dưới sao băng mà...~1
e52|5|any|🐾 Ngủ Trưa Chung|Buổi chiều lười biếng, Bông ôm bé thú cưng ngủ gật trên sofa bình yên cực kỳ.|Nhẹ nhàng đắp chăn mỏng cho cả hai rồi ngồi cạnh trông.~Ưm... ngủ dậy thấy {you} vẫn ở đây thích thật...|Chụp tấm ảnh kỷ niệm cực ngọt rồi nằm kế bên.~Ê đừng chụp lúc {me} ngủ xấu nha~|Lay mạnh gọi dậy bảo ngủ ngày tối khó ngủ.~Đang ngủ ngon mà làm hết cả hồn...~1
e53|5|any|Chiếc Ô Nhỏ|Mưa lất phất buổi tối, chỉ có một chiếc ô nhỏ đủ che sát hai người.|Khoác vai kéo Bông nép sát vào lòng không dính giọt mưa nào.~Gần quá... nghe rõ cả tiếng tim đập luôn nè...|Cầm ô nghiêng hẳn về phía Bông cho tóc khỏi ướt.~Vai {you} ướt hết rồi kìa, xích lại chung đi!|Đi nhanh hơn khiến Bông bị ướt hết nửa người.~Ướt hết váy của {me} rồi nè...~1
e54|5|any|Đứt Tay Nhỏ|Bông tập nấu ăn bị đứt vết nhỏ xíu ở đầu ngón tay, nhăn mặt mếu máo.|Rửa sạch, thổi phù phù rồi dán băng cá nhân hình mèo cho Bông.~Hết đau ngay lập tức luôn!! Dịu dàng quá trời!|Lo lắng kiểm tra kỹ rồi không cho Bông đụng nước nữa.~Chỉ là vết nhỏ xíu thôi mà cưng thế!|Cười bảo 'Vết bé như kiến cắn cũng la'.~Rát thật chứ bộ, sao vô tâm thế...~2
e55|5|any|Khăn Len Tự Đan|Bông thức hai đêm tự đan chiếc khăn len tặng bạn, mũi đan hơi lệch một chút.|Đeo ngay lên cổ khen là chiếc khăn ấm đẹp nhất từng có!~Hihi tuy hơi lệch nhưng là tấm lòng của {me} đó!|Ôm Bông cảm ơn vì sợ em thức khuya mệt mắt.~Chỉ cần {you} thích là {me} hết mệt liền!|Chê mũi đan hơi thô, chắc cất tủ không đeo.~Hức... trả lại đây, {me} không tặng nữa...~2
e56|5|any|Gấu Bông Rách|Con gấu bông tuổi thơ Bông thích nhất bị bung một đường chỉ nhỏ, em buồn thiu.|Lấy kim chỉ ngồi khâu lại cẩn thận cho Bông như mới!~Ôi trời ơi sao {you} khéo tay quá vậy!! Cảm ơn nhiều!|Ôm an ủi rồi dẫn Bông đi spa gấu bông sửa lại ngay.~Đúng là giải pháp siêu đỉnh, đỡ buồn hẳn!|Bảo 'Rách rồi vứt đi mua con mới'.~Nó là kỷ niệm từ bé của {me} mà sao vứt được...~2
e57|5|any|Kẹt Thang Máy|Thang máy trung tâm thương mại khựng nhẹ 10 giây làm đèn chớp, Bông bám chặt tay áo bạn.|Ôm nhẹ vai Bông giữ bình tĩnh, nói nhỏ 'Không sao, có anh đây'.~Phù thang chạy lại rồi... may mà có {you} ở bên!|Nắm chặt tay Bông và bấm nút liên lạc bảo vệ bình tĩnh.~{you} bình tĩnh thật đấy, {me} đỡ run hẳn!|Giả vờ kêu 'Chết rồi đứt cáp!' để dọa Bông.~Đem chuyện đó ra đùa vui lắm hả?! Quá đáng thật sự!!~5
e58|5|any|Mùa Đông Lạnh|Hai đứa đi bộ về dưới gió đông 14 độ, chóp mũi Bông đỏ ửng vì lạnh.|Áp hai lòng bàn tay ấm nóng lên hai bên má bánh bao ủ ấm cho Bông.~Ưm... tay ấm quá, muốn áp mãi thế này thôi...|Mua ngay hai củ khoai lang nướng nóng hổi chia nhau ăn.~Thơm ngọt ấm bụng cực kỳ luôn á!|Bảo 'Đi nhanh lên cho nóng người'.~Chân {me} ngắn đi sao kịp {you} chứ...~1
e59|6|any|⚠️ Cơn Ghen Nhỏ|Bông thấy một bạn nữ bình luận thả tim rất thân mật dưới bài đăng của bạn.|Trả lời bình luận kia thật giữ khoảng cách rồi quay sang ôm Bông dỗ.~Đấy, rõ ràng như thế {me} mới yên tâm chứ!|Ẩn luôn bình luận đó rồi hỏi Bông hết bực chưa.~Hết giận 90% rồi, hôn một cái là hết 100%!~kiss|Mắng Bông hay ghen tuông vớ vẩn.~...Cô ta là ai? Nói rõ ra ngay.~4
e60|6|any|⚠️ Quá Mệt Mỏi|Bạn mệt vì bài vở/công việc nên lỡ trả lời Bông hơi cộc lốc. Bông cụp mắt buồn bã.|Hít sâu xin lỗi ngay: 'Xin lỗi nhé, do mệt quá chứ không giận {me} đâu'.~Ừm... mệt thì dựa vào {me} nghỉ một chút đi nha.|Ôm Bông thật lâu để lấy lại bình tĩnh.~Không sao đâu, {me} hiểu mà, xoa lưng cho đỡ mệt nè.|Im lặng bỏ đi chỗ khác mặc kệ Bông.~...Lúc nào mệt cũng trút giận lên {me} à?~2
e61|6|any|💘 Khoảnh Khắc Tỏ Tình|Dưới ánh đèn vàng ấm, không gian im lặng, Bông ngước đôi mắt xanh xám long lanh nhìn bạn hồi hộp.|Nhìn thẳng vào mắt Bông, nắm chặt tay bày tỏ tình cảm chân thành nhất!~...Tim {me} đập muốn nổ tung rồi. {me} cũng thích {you} nhiều lắm!~kiss|Khẽ xoa má Bông: 'Từ giờ để anh chăm sóc em nhé'.~Vâng... không được bắt nạt em đâu nha!~kiss|Đánh trống lảng hỏi 'Tối nay ăn gì nhỉ?'~...Hụt hẫng thật đấy.~1
e62|6|any|Buổi Hẹn Đẹp Nhất|Bông chuẩn bị gần hai tiếng, xoay một vòng trong bộ váy xinh nhất hỏi bạn thấy sao.|Khen không ngớt lời và hôn nhẹ lên mu bàn tay em ấy!~Lịch lãm như hoàng tử ấy, ngại quá đi!|Chỉnh nhẹ lọn mái ngố rồi khen xinh muốn xỉu.~Công sức chuẩn bị hai tiếng đáng giá ghê!|Bảo 'Cũng bình thường, đi lẹ kẻo muộn'.~...Biết thế mặc đại đồ ở nhà cho xong.~1
e63|6|any|Công Khai Tình Cảm|Đi qua chỗ đông gặp bạn bè quen, bạn có nắm tay Bông công khai không?|Đan chặt mười ngón tay và tự hào giới thiệu Bông với mọi người!~Cảm giác được công khai trân trọng hạnh phúc quá đi!|Vẫn nắm tay nhẹ nhàng mỉm cười chào bạn bè.~Hì hì ai cũng khen tụi mình đẹp đôi kìa!|Vội buông phắt tay Bông ra giả vờ đi cách xa.~...Sợ ai nhìn thấy hay sợ người khác biết mình quen nhau?!~4
e64|6|any|Mưa Đêm Cuối Tuần|Đêm mưa ngồi bên cửa sổ ngắm thành phố, Bông khẽ tựa đầu lên vai bạn.|Khẽ nghiêng đầu tựa lại và nắm chặt tay Bông thật ấm.~Ước gì tối nào cũng bình yên như thế này...|Đứng dậy pha hai ly cacao nóng marshmallow mang lại.~Ngọt ấm cả tim luôn rồi nè!|Nhúc nhích vai bảo mỏi quá đừng tựa.~...Ừ, {me} ngồi thẳng dậy rồi.~1
e65|6|any|Thi Hát Karaoke|Hai đứa đi hát karaoke phòng riêng, Bông ngại cầm mic sợ hát lệch tông.|Cầm mic hát song ca cùng Bông, cổ vũ giọng ngọt như mía lùi!~Haha hát chung đỡ ngại hẳn, vui muốn xỉu!|Vỗ tay nhiệt tình quay clip khen ca sĩ độc quyền của mình.~Hihi làm {me} phổng mũi rồi đấy nha!|Chê hát chênh phô rồi giành mic hát một mình.~Không thèm hát nữa, tự đi mà diễn một mình!~1
e66|7|any|⚠️ Quên Ngày Kỷ Niệm|Hôm nay tròn tháng hẹn hò, Bông ăn mặc lộng lẫy nhìn bạn đầy chờ mong.|Mỉm cười rút hộp quà bí mật + bó hoa tường vi đã chuẩn bị sẵn!~Áaa cứ tưởng quên rồi chứ!! Yêu {you} nhất trên đời!!|Thú nhận suýt quên nhưng lập tức dẫn Bông đi bữa tối siêu xịn.~Tạm tha đấy nhé, lần sau ghi lịch vào não đấy!|Ngơ ngác hỏi 'Hôm nay là ngày gì cơ?'~Hức... {me} chuẩn bị từ sáng sớm mà...~2
e67|7|any|⚠️ Phút Yếu Lòng|Đêm khuya Bông bất ngờ nhắn: 'Tự dưng sợ sau này tụi mình sẽ hết yêu nhau mất...'|Gọi điện dỗ dành giọng trầm ấm, khẳng định tình cảm bền chặt.~Nghe giọng {you} xong hết khóc luôn rồi... yêu lắm!|Hứa sáng mai qua đón sớm ăn sáng và ôm thật lâu.~Vâng sáng mai gặp nha, {me} đợi đó!|Nhắn 'Nghĩ lung tung ít thôi, đi ngủ đi'.~...Xin lỗi làm phiền giấc ngủ của {you}.~2
e68|7|any|Hôn Trộm Bất Ngờ|Lúc bạn đang chăm chú, Bông rón rén thơm cái chụt vào má bạn rồi định chạy biến!|Nhanh tay kéo Bông ngồi gọn vào lòng giữ lại hôn đáp trả!~Áa chơi ăn gian!! Tim đập loạn hết rồi nè~kiss|Cười tít mắt xoa đầu khen bé Bông nay bạo ghê!~Tại góc nghiêng của {you} đẹp trai quá không nhịn được!|Nhăn mặt bảo 'Đang bận đừng nghịch linh tinh'.~...Xin lỗi làm phiền.~1
e69|7|any|Ghen Với Điện Thoại|Bạn ngồi cạnh Bông nhưng lướt điện thoại 15 phút liền. Bông liền rút máy khỏi tay bạn.|Tắt màn hình ngay, ôm Bông xin lỗi và dồn hết chú ý vào em.~Ở cạnh {me} thì chỉ được nhìn {me} thôi biết chưa!|Chọc cù lét nhẹ làm Bông cười khúc khích rồi dẹp máy.~Haha nhột quá tha cho {me} đi!!|Giật lại máy khó chịu bảo đang xem việc quan trọng.~...Đưa máy đây xem đang nhắn với ai mà giấu?!~4
e70|7|any|Đêm Sấm Sét|Ngoài trời sấm chớp đùng đoàng, Bông giật bắn mình úp mặt vào ngực bạn run lẩy bẩy.|Ôm chặt lấy Bông, bịt nhẹ hai tai và vỗ lưng dỗ dành thật dịu dàng.~Ở trong vòng tay {you} hết sợ tiếng sấm luôn rồi...|Bật nhạc nhẹ đeo tai nghe cho Bông và nắm tay không rời.~Chu đáo quá đi, may mà có {you} ở bên...|Cười trêu bảo lớn đầu rồi còn sợ sấm.~Hức... đáng sợ thật mà sao lại cười {me}...~2
e71|7|any|Chơi Game Đôi|Hai đứa lập đội chơi game, đối thủ bắn gục Bông trước rồi chat trêu chọc.|Xông lên hạ sạch đội địch bảo kê cho Bông lấy lại danh dự!~Quá ngầu luôn!! Gánh {me} lên hạng đỉnh quá!|An ủi Bông trận sau làm lại, vui là chính mà.~Hihi có {you} chơi cùng thua cũng vui!|Chê Bông bắn kém kéo tụt hạng.~...Thoát game luôn, tự đi mà bắn một mình!~5
e72|7|any|Chọn Váy Khó Khăn|Bông cầm hai chiếc váy đen và xanh phân vân mãi không biết chọn cái nào.|Chốt luôn: 'Lấy cả hai đi, bé mặc cái nào cũng tôn dáng hết!'~Áaa chiều hư {me} mất thôi!! Yêu quá đi!|Tư vấn thật tâm chọn chiếc tôn da trắng nhất cho Bông.~Mắt nhìn của {you} lúc nào cũng chuẩn hết á!|Ngáp dài bảo 'Cái nào chẳng giống nhau, chọn đại đi'.~Hứ, lần sau đi mua một mình cho khỏe!~1
e73|7|any|Sấy Tóc Cho Em|Bông mới gội đầu xong, mái tóc đen dài ướt sũng thơm nức mùi dầu gội hoa đào.|Cầm máy sấy bật chế độ ấm nhẹ nhàng sấy khô từng lọn tóc cho Bông.~Ưm... dễ chịu muốn ngủ gật luôn, cưng quá đi~|Lấy khăn bông mềm lau khô trước rồi chải tóc thật nhẹ tay.~Nhẹ tay thế này chẳng rụng sợi tóc nào luôn!|Bảo 'Tự sấy đi, cầm máy mỏi tay lắm'.~Ừ để {me} tự làm...~1
e74|7|any|⚠️ Ghen Ảnh Cũ|Bông nhìn thấy ảnh chụp chung cũ có một bạn nữ đứng khoác tay khá gần bạn.|Ôm Bông từ sau lưng giải thích rõ và chụp ngay 10 tấm ảnh mới đè lên!~Hì hì vậy mới ngoan chứ, quá khứ cho qua nha!|Cười trêu 'Lúc đó xấu hoắc, giờ mới đẹp trai để yêu {me} này'.~Xì, tự tin ghê nhưng mà công nhận!|Cau mày bảo 'Chuyện từ hồi nào rồi còn moi ra'.~...Vẫn còn giữ ảnh khoác tay cô ta cơ đấy?~4
e75|8|any|⚠️ Bữa Tối Ánh Nến|Bông tự tay làm bữa tối lãng mạn nhưng lỡ làm hơi cháy cạnh miếng bít tết.|Ăn ngon lành và hôn lên má khen đầu bếp dễ thương nhất quả đất!~Hì hì ngại quá, lần sau {me} sẽ canh lửa kỹ hơn!~kiss|Cười dịu dàng gắp phần cháy cho mình, phần ngon nhất cho Bông.~Sao {you} lúc nào cũng cưng chiều {me} thế này...|Nhăn mặt bảo 'Cháy khét thế này sao ăn được'.~Hức... {me} bị bắn dầu bỏng tay để làm cho {you} đấy...~2
e76|8|any|Chăm Bạn Ốm|Bạn bị cảm sốt nhẹ, Bông lập tức chạy qua nấu cháo trắng và lau trán suốt buổi.|Nắm tay Bông cảm ơn vì đã vất vả, kéo em ngồi nghỉ cạnh giường.~Chỉ cần {you} mau khỏe lại là {me} vui rồi!|Hôn nhẹ lên tay Bông bảo có y tá xinh thế này khỏi bệnh liền.~Đang ốm mà còn dẻo miệng nữa chứ~kiss|Đuổi Bông về bảo lây bệnh mất công.~Người ta lo cho mới qua chăm mà nỡ đuổi...~1
e77|8|any|Sáng Chủ Nhật|Sáng chủ nhật trời rét, Bông cuộn tròn trong chăn như cục bông không chịu dậy.|Chui vào ôm nựng bên má đánh thức bằng mùi bánh mì nướng thơm lừng.~Ưm... cho ngủ thêm 5 phút nữa thôi mà~|Pha sẵn sữa ấm đặt đầu giường rồi vuốt tóc gọi dậy dịu dàng.~Ngọt ngào quá, dậy ngay đây ạ!|Giật phăng chăn ra bắt dậy tập thể dục.~Á lạnh quá!! Đáng ghét!!~5
e78|8|any|Biệt Danh Riêng|Bông muốn bạn đặt một biệt danh thật ngọt chỉ riêng hai người dùng.|Gọi là 'Công chúa Bông' kèm nụ hôn lên trán.~Hì hì nghe cưng xỉu luôn á!~kiss|Gọi là 'Cục đào nhỏ của anh'.~Trời ơi ngọt lịm tim luôn rồi nè~|Bảo gọi tên Vi đủ rồi, bày đặt làm gì.~Khô khan quá đi mất...~1
e79|8|any|Ánh Mắt Xung Quanh|Đi tiệc cùng bạn bè, Bông mặc váy xinh nổi bật khiến nhiều người ngoái nhìn.|Tự hào khoác eo Bông thật tự nhiên để ai cũng biết hoa đã có chủ.~Hì hì đánh dấu chủ quyền khéo quá nha!|Ghé tai thì thầm 'Em đẹp nhất tối nay đấy'.~Nói nhỏ thế làm tai {me} nóng bừng lên luôn nè!|Khó chịu kéo Bông đi về ngay vì nhiều người nhìn.~Đang vui mà sao lại nổi nóng thế...~1
e80|8|any|Màn Hình Khóa|Bông tò mò bật màn hình khóa điện thoại của bạn lên xem hình nền.|Hiện ngay ảnh Bông đang cười tít mắt siêu đáng yêu!~Áa lén chụp lúc nào mà đẹp thế!! Thích quá!|Hiện ảnh hai đứa nắm tay cực lãng mạn!~Đẹp đôi thật sự luôn á!|Là hình nền mặc định trống trơn.~Hứ, đổi sang ảnh hai đứa mình đi nha!~1
e81|8|any|Giáng Sinh Ấm|Đêm Noel ngoài phố lung linh đèn màu, Bông đứng dưới cây thông ước điều thầm kín.|Ôm lấy Bông từ phía sau thì thầm: 'Anh ước mọi mùa đông sau này đều có em'.~Em cũng ước y hệt như vậy luôn đó...~kiss|Lấy trong túi ra hộp quà nhỏ có chiếc vòng cổ lấp lánh tặng Bông.~Áaa đẹp quá đi, đeo cho em ngay đi nha!|Kêu lạnh và đông quá, giục về nhà sớm.~Đêm Noel có mỗi một ngày trong năm mà...~1
e82|8|any|Đi Siêu Thị Chung|Hai đứa đẩy xe đi siêu thị mua đồ ăn vặt và nguyên liệu nấu lẩu cuối tuần.|Nhét đầy xe các loại sữa dâu, bánh ngọt Bông thích chẳng cần nhìn giá!~Ôi thiên đường mua sắm cùng người yêu là đây!|Cùng nhau bàn công thức nấu lẩu kim chi như vợ chồng son.~Hihi nghe thích quá đi mất!|Cằn nhằn bỏ bớt đồ ăn vặt của Bông ra khỏi xe.~Lâu lâu mới đi siêu thị mà cũng cấm...~1
e83|9|any|Du Lịch Đà Lạt|Hai đứa lên kế hoạch đi Đà Lạt hai ngày ngắm vườn cẩm tú cầu ngập sương.|Lên lịch kỹ toàn quán bánh ngọt và đồi hoa đẹp nhất cho Bông!~Không gì tuyệt bằng đi Đà Lạt với {you}!|Hứa chụp cho Bông cả nghìn tấm ảnh đẹp như nàng thơ.~Chuyến đi trong mơ đây rồi!!|Bảo tự Bông lên lịch đi, lười tính lắm.~Đi chơi chung mà chẳng háo hức gì hết...~1
e84|9|any|Nấu Ăn Trong Bếp|Hai đứa cùng đứng trong bếp làm mì Ý kem nấm thơm lừng.|Đứng sau lưng vòng tay ôm eo chỉ Bông khuấy sốt cực tình cảm!~Ưm... ôm thế này sao tập trung nấu ăn được chứ~kiss|Cười đùa chấm chút bột mì lên má nhau siêu vui.~Haha mặt {you} trắng xóa như mèo rồi kìa!|Chê Bông thái hành chậm rồi đẩy ra làm một mình.~Muốn phụ một chút cho vui mà...~1
e85|9|any|Pháo Hoa Giao Thừa|Đúng 0 giờ giao thừa, pháo hoa bùng sáng rực rỡ trên bầu trời đêm.|Quay sang nhìn Bông thay vì nhìn pháo hoa và trao một nụ hôn ngọt ngào!~Năm mới hạnh phúc nhất cuộc đời em luôn...~kiss|Nắm chặt tay Bông cùng đếm ngược và chúc nhau bình an mãi mãi.~Hứa năm nào cũng đón giao thừa cùng nhau nha!|Mải giơ điện thoại quay pháo hoa quên luôn Bông bên cạnh.~Pháo hoa đẹp hơn {me} luôn rồi à...~1
e86|9|any|Về Ra Mắt|Bố mẹ Bông mời bạn cuối tuần qua nhà ăn cơm, bạn có chuẩn bị gì không?|Mua giỏ hoa quả nhập khẩu xịn, lễ phép ghi điểm tuyệt đối với hai bác!~Bố mẹ khen {you} chín chắn nhất quả đất luôn, {me} tự hào ghê!|Đến đúng giờ ăn mặc lịch sự, phụ Bông dọn bàn ăn cực ngoan.~Mẹ bảo nhìn hai đứa hợp đôi lắm luôn!|Đến trễ lại ăn mặc xuề xòa chẳng mang gì.~Làm {me} ngại với bố mẹ quá đi mất...~2
e87|9|any|Lời Hứa Tương Lai|Hai đứa ngồi trên ban công ngắm trăng, Bông khẽ hỏi: 'Sau này mình sẽ luôn hạnh phúc chứ?'|Đeo vào tay Bông chiếc nhẫn đôi hứa sẽ luôn yêu thương và bảo vệ em!~...Em đồng ý đi cùng anh đến hết quãng đời này!~kiss|Ôm Bông thật chặt bảo chỉ cần có nhau thì ngày nào cũng hạnh phúc.~Yêu {you} nhiều lắm luôn á!|Cười trừ bảo 'Chuyện tương lai ai biết trước được'.~Hức... sao nói nghe mong manh vậy...~2
e88|9|any|Buổi Sáng Ngọt Ngào|Cuối tuần Bông dậy sớm làm bánh waffle dâu tây và trứng ốp hình trái tim cho bạn.|Ôm xoay Bông một vòng khen ngon hơn cả nhà hàng 5 sao!~Hì hì ăn nhiều vào nhé, công sức cả sáng của em đó!|Đút miếng đầu tiên cho Bông ăn trước rồi hôn nhẹ lên má.~Ngọt quá đi mất~kiss|Ăn vội vàng chẳng khen lấy một câu.~Không khen một tiếng nào luôn hả...~1
e89|10|any|💍 Váy Cưới Tinh Khôi|Bông mặc thử chiếc váy cô dâu trắng muốt bước ra, lộng lẫy như thiên thần.|Đứng hình mấy giây rồi bước tới ôm trọn cô dâu đẹp nhất đời vào lòng!~Chồng ơi nhìn gì mà đơ ra thế, em ngại quá đi~kiss|Rưng rưng khen vợ xinh đến mức không thốt nên lời.~Hạnh phúc quá đi mất... cảm ơn chồng!|Nhìn lướt qua bảo 'Ừ cũng ổn đấy'.~Cưới xin cả đời mà nói mỗi câu 'cũng ổn' à?!~5
e90|10|any|💍 Tuần Trăng Mật|Tuần trăng mật tại resort biển xanh, hoàng hôn nhuộm hồng cả phòng ban công.|Ôm vợ ngắm biển, rót nước đào và hôn lên nốt ruồi lệ dưới mắt em.~Chồng ơi... hạnh phúc như giấc mơ vậy~kiss|Cùng vợ dạo chân trần trên cát viết tên hai đứa thật to.~Sóng có xóa đi thì tên chồng vẫn ở trong tim vợ!|Lôi laptop ra làm việc giữa tuần trăng mật.~Chồng ơi dẹp việc sang một bên đi mà...~1
e91|10|any|💍 Nhõng Nhẽo Đêm Khuya|Nửa đêm vợ Bông chọc nhẹ vào má bạn thì thầm: 'Chồng ơi, ôm vợ ngủ đi'.|Kéo vợ lọt thỏm vào lòng đắp kín chăn rồi hôn nhẹ lên trán chúc ngủ ngon.~Ấm quá... ngủ ngon nhé chồng yêu~kiss|Vuốt nhẹ mái tóc đen dài đến khi vợ ngủ say mới thôi.~Chồng dịu dàng nhất trên đời!|Quay lưng lại bảo 'Đang buồn ngủ, để yên'.~Hứ! Không thương vợ nữa rồi!~1
e92|10|any|💍 Kỷ Niệm Ngày Cưới|Kỷ niệm ngày cưới, bạn bí mật trang trí cả phòng đầy hoa tulip và tường vi.|Tặng vợ bó hoa lớn kèm thư tay viết kín những điều bạn yêu ở Bông!~Chồng ơi vợ cảm động muốn khóc luôn rồi!! Yêu chồng nhất!!~kiss|Chuẩn bị bữa tối toàn món Hàn, món Nhật vợ mê nhất + trà sữa đường đen!~Đúng chuẩn chồng quốc dân 1000 điểm!!|Quên béng đi tưởng hôm nay là ngày bình thường.~Hức... ngày cưới mà chồng cũng quên được sao?!~2
e93|10|any|💍 Cuối Tuần Ở Nhà|Cả hai cùng nằm lười xem phim, ăn kem đào và chơi với bé thú cưng cả ngày.|Vừa đút kem cho vợ vừa xoa má khen cuộc sống thế này là thiên đường!~Hì hì thiên đường nhỏ của riêng hai vợ chồng mình!|Cùng vợ dọn dẹp lại tủ đồ thật gọn rồi phối đồ mới cực xinh.~Chồng lúc nào cũng chiều vợ hết mực!|Bỏ vợ ở nhà một mình đi nhậu từ sáng tới tối.~Chồng đi đâu cả ngày bỏ vợ một mình...~5
e94|3|any|Bức Ảnh Đẹp|Bông nhờ bạn chụp ảnh ngoài nắng nhưng chụp xong hình hơi bị ngược sáng tối om.|Kiên nhẫn đổi góc chụp lại thật có tâm cho tới khi Bông ưng ý 100%!~Ui tấm này đẹp như tạp chí luôn, xứng danh thợ ảnh xịn!|Tải app chỉnh màu sáng lung linh lại ngay cho Bông.~Hì hì cứu ảnh thần sầu luôn nha!|Bảo 'Mặt thế chụp sao đẹp hơn được'.~Hứ!! Đưa điện thoại đây không nhờ nữa!!~5
e95|4|any|Cơn Buồn Ngủ|Hai đứa ngồi học bài ở quán cà phê, Bông ngáp ngắn ngáp dài mắt díu lại.|Để Bông gối đầu lên cánh tay mình chợp mắt 20 phút cho tỉnh táo.~Ngủ dậy khỏe hẳn, tay {you} có bị tê không đấy?|Gọi ly trà đào mát lạnh giúp Bông tỉnh ngủ rồi vỗ má nhẹ.~Cảm ơn {you}, đỡ buồn ngủ hẳn rồi!|Búng mạnh lên trán kêu tỉnh dậy ngay.~Á đau!! Có cần búng mạnh thế không?!~5
e96|5|any|Lời Khen Bất Ngờ|Hôm nay Bông đổi kiểu trang điểm mới trong veo kiểu Hàn, hơi lo bạn không nhận ra.|Nhận ra ngay giây đầu tiên, khen màu son với má hồng hôm nay siêu ngọt!~Áa tinh ý quá trời luôn á, thích ghê!!|Cúi sát ngắm kỹ làm Bông đỏ mặt rồi khen xinh hơn mọi ngày.~Đừng nhìn gần thế tim đập nhanh lắm!|Không nhận ra gì cả, hỏi 'Hôm nay có gì khác à?'~Mất công ngồi trang điểm cả tiếng đồng hồ...~1
e97|2|cinema|🎬 Phim Ma Kinh Dị|Đang xem phim ma trong rạp tối om, bỗng con ma nhảy xổ ra màn hình! Bông giật bắn mình nhắm tịt mắt bám chặt tay áo bạn!|Ôm lấy Bông vào lòng, che mắt em lại và vỗ vai trấn an thật ấm áp!~Hức... sợ muốn xỉu luôn, may mà có {you} ôm...~kiss|Nắm chặt hai bàn tay đang run của Bông, thì thầm 'Giả thôi, đừng sợ'.~Cảm ơn {you}, nắm chặt đừng buông tới hết phim nha!|Đẩy tay Bông ra cười lớn: 'Nhát gan thế, phim giả mà cũng hét!'~Đáng ghét thật sự!! Không bao giờ đi xem phim với {you} nữa!!~5
e98|2|cinema|🎬 Phim Tình Cảm|Rạp phim chiếu đúng cảnh hôn lãng mạn dưới mưa, không gian yên tĩnh, Bông khẽ liếc nhìn bạn với hai má ửng hồng...|Khẽ nắm tay Bông, nghiêng người đặt một nụ hôn thật dịu dàng lên má/môi em!~Ưm... trong rạp tối mà táo bạo quá đi... tim đập muốn vỡ rồi!~kiss|Thì thầm bên tai Bông: 'Nhưng tụi mình ngoài đời còn ngọt hơn phim nhiều'.~Áa tai {me} nóng bừng luôn rồi nè...~kiss|Ngáp dài bảo 'Phim sến súa quá, buồn ngủ chết đi được'.~Chẳng có chút lãng mạn nào hết trơn...~1
e99|2|cinema|🎬 Phim Hành Động|Cảnh đua xe cháy nổ cực mãn nhãn, hai đứa cùng nhai bắp rang caramel thì tay chạm trúng nhau trong hộp bắp!|Không rút tay ra mà tự nhiên đan nhẹ ngón tay mình vào tay Bông!~Ơ... tay {you} ấm quá, thôi cứ nắm thế này xem tiếp nha~|Cười dịu dàng nhường miếng bắp nhiều caramel nhất cho Bông ăn.~Hihi miếng này ngọt nhất luôn, cảm ơn nha!|Rút tay nhanh như điện giật rồi đẩy hộp bắp sang hẳn Bông.~Ơ... {me} có làm gì đâu mà giật mình thế?~1
e100|2|cinema|🎬 Phim Hoạt Hình|Bộ phim hoạt hình về chú mèo con đi tìm chủ cảm động quá khiến Bông sụt sịt rơm rớm nước mắt!|Lấy khăn giấy nhẹ nhàng lau nước mắt và xoa đầu dỗ Bông thật dịu dàng.~Hức... cảm ơn nha, cảnh chú mèo tìm được nhà cảm động quá!|Ôm vỗ vai Bông bảo: 'Bé mèo có kết thúc đẹp rồi, đừng khóc nữa nha'.~Hihi ừm, kết thúc có hậu vui quá trời!|Cười trêu: 'Phim hoạt hình con nít mà cũng ngồi khóc nhè!'~Hứ! Người ta có trái tim nhạy cảm chứ bộ!~1
`.trim().split("\n").map(l=>{const p=l.split("|"),mk=(s,b)=>{const x=s.split("~");return{t:x[0],r:x[1],spec:b?null:(x[2]||null),flag:b?(+x[2]||1):0}};return{id:p[0],lv:+p[1],loc:p[2],tag:p[3],desc:p[4],good:mk(p[5],0),mid:mk(p[6],0),bad:mk(p[7],1)}});

return{LEVELS,FOOD_CATS,FOODS,WARDROBE,MAKEUP,PETS,PET_SHOP,LOCATIONS,MOVIE_GENRES,CHATS,EVENTS};
})();
