// Dubki question bank: the Food pack. Same format as prompts.js.
// This file adds its questions to window.DUBKI_MORE, which game.js reads after prompts.js.
(window.DUBKI_MORE = window.DUBKI_MORE || []).push(String.raw`
# khana | Food | खाना
? mithai | Name an Indian sweet | कोई भारतीय मिठाई बताओ
1 Gulab jamun=Gulab jamoon, Jalebi=Jilebi=Jilebee, Rasgulla=Rosogolla=Rasagola=Rasogolla=Roshogolla, Laddu=Ladoo=Motichoor laddu=Besan laddu=Boondi laddu, Barfi=Burfi=Barfee, Unnakai
2 Kaju katli=Kaju barfi, Rasmalai, Kheer=Payasam=Payasa, Gajar ka halwa=Gajar halwa, Halwa=Halva=Suji halwa=Sooji halwa=Moong dal halwa, Peda=Pedha=Peda sweet, Soan papdi=Son papdi, Mysore pak, Pazham Pradhaman
3 Kalakand, Sandesh=Sondesh, Imarti=Jangiri, Rabri=Rabdi, Ghevar, Modak=Modakam, Malpua, Milk cake, Petha=Agra ka petha, Kulfi=Qulfi, Gujiya=Karanji, Puran poli, Balushahi=Badusha, Cham cham=Chum chum, Mishti doi, Shrikhand=Shrikand, Phirni=Firni, Jagannath Ballabha, Chhena Tadia
4 Rajbhog, Kala jamun, Shahi tukda, Basundi, Double ka meetha, Qubani ka meetha=Khubani ka meetha, Chhena poda=Chena poda, Pantua, Bebinca=Bebinka, Patishapta, Gajak, Chikki, Pinni, Seviyan=Sewai=Vermicelli kheer, Kaju roll=Kaju pista roll, Thekua, Anarsa, Langcha, Lavang latika, Adhirasam=Arisa=Ariselu, Mohanthal, Ghughra, Sohan halwa, Khaja, Boondi=Meethi boondi, Rewri=Revdi, Kheer kadam, Chhena Mudki, Gaja, Chhena Mandua, Jenamani
5 Pootharekulu=Putharekulu, Daulat ki chaat=Nimish=Malaiyo, Singori=Singodi, Bal mithai, Sitabhog=Mihidana, Parwal ki mithai, Unniyappam=Neyyappam, Sarbhaja=Sarpuria, Jaynagarer moa=Joynagar moa, Dharwad peda, Kunda=Belgaum kunda, Ada pradhaman, Chhena gaja, Tilkut, Chandrakala, Obbattu=Holige, Khurma, Patoleo, Dodol, Shufta, Sutarfeni, Kharwas=Junnu, Rasabali, Zauq-e-shahi, Khuruma, Radhaballav, Hansakeli, Payesh with date palm jaggery, goan nevri
? roti | Name an Indian bread | कोई भारतीय रोटी या ब्रेड बताओ
1 Roti=Chapati=Phulka=Chapathi=Chapatti, Naan=Butter naan=Garlic naan=Nan=Nan bread, Paratha=Parantha=Aloo paratha=Paratta, Akki rotti
2 Puri=Poori, Kulcha=Amritsari kulcha=Kulche, Bhatura=Bhature=Bhatoora, Rumali roti=Roomali roti=Rumali, Tandoori roti=Tandoori, Makki ki roti=Makke ki roti=Makki roti
3 Bajra roti=Bajre ki roti=Bhakri=Bhakhri, Thepla=Methi thepla, Missi roti, Jowar roti=Jowar bhakri=Jolada roti, Lachha paratha=Laccha paratha, Luchi, Pav=Pao, Malabar parotta=Parotta=Kerala parotta=Porotta, Ragi roti, Jolada Rotti
4 Baati=Bati, Litti, Sheermal=Shirmal, Akki roti, Thalipeeth, Kachori=Radhaballabhi, Puran poli, Bakarkhani=Baqarkhani, Khamiri roti, Appam=Palappam=Aappam, Chhilka Roti
5 Khoba roti, Girda=Tchot=Lavasa, Kulthi roti, Pathiri, Siddu, Taftan=Taftoon, Tingmo, Khambir, Koki=Sindhi koki, Poee=Poi, Sanna, Babru, Mandige=Mande, Bafla, Dhebra, Rot, Khasta roti, Varqi paratha=Warqi paratha, Bhatooru, Dalpuri
? dal | Name a dal, bean or other pulse eaten in India | भारत में खाई जाने वाली कोई दाल या दलहन बताओ
1 Moong dal=Moong=Mung=Green gram, Toor dal=Arhar dal=Arhar=Toor=Tur=Tuvar, Chana dal=Chana=Bengal gram, Masoor dal=Masoor=Red lentil=Lentil
2 Urad dal=Urad=Black gram=Kali dal, Rajma=Kidney bean=Kidney beans=Rajma chawal, Chole=Kabuli chana=Chickpea=Chickpeas=Chhole=Chana masala, Kala chana=Black chickpea
3 Lobia=Black eyed pea=Rongi=Chawli=Black eyed beans=Lobhiya, Soybean=Soya bean=Soya, Matar=Dried peas=Peas=Vatana=Matra=Mattar, Soya chunks=Soya nuggets=Meal maker, Rajma chitra
4 Moth dal=Moth=Matki=Moth bean=Mothi, Kulthi=Horse gram=Kulith=Kollu=Ulavalu=Gahat=Hurali
5 Val=Vaal=Field bean=Sem beans=Lablab=Avarekalu=Surti papdi, Khesari dal=Khesari=Lakh dal=Lakhori dal, Bhatt=Bhat ki dal=Black soybean=Bhatt ki dal, Navrangi dal=Rice bean, Pavta=Lilva, Broad bean=Bakla=Fava bean=Fava beans=Sem ki phali, Cowpea, Field pea, Pigeon pea, Split pea, Yellow pea, Dhuli moong, Dhuli masoor, Safed matar, Hara matar, Kala vatana, Safed vatana, Chori
? masala | Name a spice from an Indian kitchen | भारतीय रसोई का कोई मसाला बताओ
1 Haldi=Turmeric=Halad, Jeera=Cumin=Zeera=Jeeru, Mirch=Lal mirch=Red chilli=Chilli=Chili=Red chilli powder, Dhania=Coriander=Dhaniya=Kothmir, Garam masala=Garam masala powder, Curry leaves=Kadi patta=Curry leaf=Meetha neem
2 Elaichi=Cardamom=Green cardamom=Elaichi dana, Laung=Clove=Cloves=Lavang=Laving, Cinnamon, Kali mirch=Black pepper=Pepper, Rai=Mustard seed=Mustard=Sarson=Sarso, Hing=Asafoetida=Heeng, Saunf=Fennel=Sauf, Gingelly
3 Ajwain=Carom=Carom seeds=Ajma, Methi=Fenugreek=Methi dana=Methi seeds, Kasuri methi=Kasoori methi, Kesar=Saffron=Zafran=Keshar, Amchur=Amchoor=Dry mango powder=Aamchur, Jaiphal, Kala jeera, Chaat masala=Chat masala, Sonth=Dry ginger=Saunth=Sund, Onion seed
4 Chakri phool, Poppy seeds, Anardana, Kala namak=Black salt, Sambar masala=Sambar powder, Kalpasi=Dagad phool=Stone flower=Patthar ke phool, Caraway, Cassia=Taj, Garcinia indica, Gambooge
5 Pipli, Celery seed=Ajmod, Cobra saffron, Kebab chini, Triphal=Timur, Vetiver=Khas=Khus, Kachri, Kudampuli=Malabar tamarind, Gandhraini=Jambu, Goda masala, Tirphal, Nagakesar, Wild celery, Dog mustard, Panch foron, Harad=Haritaki, Tragacanth=Gond katira, Pandan=Ramba, Rose petals=Gulab patti, Char magaz
? chaat | Name an Indian street snack | कोई भारतीय स्ट्रीट स्नैक या चाट बताओ
1 Golgappa=Puchka=Phuchka=Gupchup, Samosa=Singara=Shingara=Samoosa, Vada pav=Wada pav=Vada Pao, Pav bhaji=Pao bhaji, papad
2 Bhel, Aloo tikki=Tikki, Dahi puri, Papdi chaat=Papri chaat, Pakora=Bhajiya=Pakoda=Bhajji=Bhajia, Momos=Momo, Kachori=Kachauri, Chole bhature=Chhole bhature=Chana bhatura=Chole bhatoora, Dahi bhalla=Dahi vada=Dahi bhalle, Jalebi=Jilebi, Dosa=Masala dosa=Dosai, Idli=Idly
3 Misal pav=Misal, Dabeli, Kathi roll=Egg roll=Roll=Kati roll=Frankie, Jhalmuri, Dhokla=Dhokala, Medu vada=Vada, Bread pakora, Raj kachori, Chowmein=Noodles, Aloo chaat, Bhutta=Corn=Roasted corn, Bun maska=Maska bun, Tokri chaat=Katori chaat=Basket chaat, Khandvi, Poha=Pohe, Omelette=Bread omelette, alu tikki, alu chat, Ragda patties, Sharkarapuratti
4 Litti chokha=Litti, Batata vada=Aloo bonda=Bonda, Ragda pattice=Ragda pattis, Mirchi bajji=Mirchi vada=Mirchi bhajji, Punugulu, Kachori sabzi, Moong dal cheela=Cheela=Chilla, Ghugni, Ram laddu, Kanda bhaji=Onion pakoda, Paniyaram=Paddu=Kuzhi paniyaram=Appe, Bhakarwadi, Sundal, Sabudana vada, Bun kebab, Seekh kebab=Kebab=Kabab, Cutting chai, Keema pav, Telebhaja, Kulcha=Matar kulcha=Chole kulche=Kulche, Fafda=Fafda jalebi, Chakkavaratti, Khichu, Lonavala chikki, Locho, Kadboli
5 Kulle ki chaat=Kulle, Tamatar chaat=Tamatar ki chaat, Dahi gujiya, Bedmi puri=Bedmi aloo=Bedai, Mangode=Mangodi, Girmit, Kothu parotta=Kothu, Bhutte ka kees, Joshi vada=Garadu, Churmuri, Banana chaat, Masala puri, Aloo dum dahi vada=Dahibara aludum, Mutta bajji, Laphing=Laping, Palak patta chaat, Sel roti, Kothimbir vadi, Lukhmi, Mughlai paratha, Nadru monje, Shakarkandi=Shakarkandi chaat, Poornalu, Dahibara Aludam, Thattai (Indian food), Pyaaj Kachori, Khoi, sweet potato curry, elanchi, sweetna, Hurum, Thengamuri
? aam | Name a variety of mango | आम की कोई किस्म बताओ
1 Alphonso=Hapus=Alfonso, Dasheri=Dussehri=Dashehari, Langra
2 Kesar=Gir Kesar, Safeda=Banganapalli=Banganapalle=Benishan=Baingan phalli, Chaunsa=Chausa, Totapuri=Kili mooku
3 Himsagar=Khirsapati, Badami, Sindhuri=Sinduri, Neelam, Rajapuri, Fazli, Raspuri
4 Mallika, Amrapali, Malgova=Malgoa=Mulgoba, Imam Pasand=Himayat=Himam Pasand, Pairi=Payari, Bombay Green=Malda, Lalbagh=Sundari, Gulab Khas, Zardalu=Jardalu, Mankurad, Suvarnarekha, Ratna, Husnara=Husnaara
5 Kohitur, Noorjahan=Nurjahan, Kishan Bhog=Krishna Bhog, Lakshman Bhog=Lakhan Bhog, Rataul, Pusa Arunima, Pusa Surya, Pusa Lalima, Arka Puneet, Arka Anmol, Rani Pasand, Moovandan, Vanraj, Chinna Rasalu=Rasalu=Pedda Rasalu, Sindhu, Appemidi, Fernandin, Ambika, Kalapadi=Kalapady, Bhavani Chaurasa, Jawahar, Dudhiya Malda=Digha Malda, Miyazaki, Bishwanath Chatterjee
? sabzi | Name a vegetable sold in an Indian sabzi mandi | सब्ज़ी मंडी में मिलने वाली कोई सब्ज़ी बताओ
1 Aloo=Potato=Alu, Pyaz=Onion=Pyaaz, Tamatar=Tomato, Gobi=Cauliflower=Phool gobi=Gobhi, Bhindi=Okra=Lady finger
2 Baingan=Brinjal=Eggplant, Palak=Spinach, Gajar=Carrot, Matar=Peas=Green peas, Patta gobi=Cabbage=Band gobi=Pattagobhi, Shimla mirch=Capsicum=Bell pepper, Lauki=Bottle gourd=Ghiya=Doodhi, Karela=Bitter gourd, Mooli=Radish, Kheera=Cucumber=Kakdi, Kaddu=Pumpkin
3 Tori=Turai=Ridge gourd=Turi=Torai, Methi=Fenugreek, Beans=French beans=Green beans, Arbi=Colocasia=Taro=Arvi, Lehsun=Garlic, Adrak=Ginger, Hari mirch=Green chilli, Chukandar=Beetroot=Beet, Shalgam=Turnip, Parwal=Pointed gourd=Potol, Tinda=Apple gourd, Sweet potato=Shakarkand=Shakarkandi, Mushroom=Khumb, Dhania=Coriander, Sarson ka saag=Sarson=Mustard greens=Sarson da saag, Broccoli, Corn=Bhutta=Makka
4 Drumstick=Sahjan=Moringa=Munga, Kathal=Jackfruit, Kundru=Ivy gourd=Tindora=Tendli, Jimikand=Yam=Suran=Elephant foot yam=Ole=Sooran, Bathua, Gwar phali=Cluster beans=Guar=Gawar, Kamal kakdi=Lotus root=Nadru=Lotus stem, Nenua=Sponge gourd=Gilki, Kachcha kela=Raw banana, Chaulai=Amaranth=Lal saag, Sem=Broad beans=Papdi, Snake gourd=Chichinda=Padwal, Knol khol=Kohlrabi=Ganth gobi, Hari pyaz=Spring onion=Green onion, Zucchini, Pudina=Mint, Lobia phali=Yardlong beans=Barbati, Lettuce=Salad patta, Chow chow=Chayote
5 Kakoda=Kantola=Spine gourd=Kankoda=Kakrol, Banana flower=Mocha=Kele ka phool, Banana stem=Thor=Vazhaithandu, Poi saag=Pui shaak=Malabar spinach=Poi, Ash gourd=Petha=Winter melon, Gongura=Ambadi, Phalsa, Kachnar, Sangri=Ker sangri, Lingri=Fiddlehead=Lingda, Guchhi=Morel, Kalmi saag=Water spinach, Bamboo shoot, Water chestnut=Singhara, Ratalu=Purple yam, Sorrel=Khatta palak=Chuka, Chana saag
? streetfood | Name an Indian street food | भारत का कोई स्ट्रीट फ़ूड बताओ
1 Pani puri=Gol gappa=Puchka=Pani ke batashe=Gupchup, Samosa=Samoosa, Vada pav=Wada pav=Vada Pao, Chaat
2 Bhel puri=Bhel=Bhelpuri, Dahi puri, Sev puri=Sevpuri, Aloo tikki, Pav bhaji=Pao bhaji, Kachori, Jalebi=Jilebi, Dosa=Dosai
3 Momos=Momo, Chowmein, Egg roll, Kathi roll, Frankie, Chole bhature=Chana bhatura=Chhole bhature=Chole bhatoora, Tikki, Pakora=Bhajji=Bhajiya=Pakoda, Idli=Idly, Dhokla=Dhokala, Misal pav, Litti chokha, Dabeli, Vada=Vadai
4 Ragda pattice, Aloo chat=Aloo chaat, Papdi chaat, Corn bhel, Masala dosa, Uttapam, Poha=Pohe, Jhal muri, Ghugni, Sattu paratha, Chilla, Khaman, Fafda, Gathiya, Patra, Bajji, Bonda, Punugulu, Mirchi bajji, Bread pakora, Samosa chaat
5 Kutchi dabeli, Dahi vada=Dahi bhalla, Raj kachori, Bhutte ka kees, Thukpa=Thuppa, Soya chaap, Chole kulche, Kulcha=Kulche, Amritsari fish, Tunday kebab, Galouti kebab, Kulfi falooda, Rabri jalebi, Malai chaap, Ram ladoo, Kachori sabzi, Bedmi puri, Nagori halwa, Daulat ki chaat, Baati chokha, Chokha, Piyaji, Beguni, Telebhaja, Singara, Muri
? fruit | Name a fruit eaten in India | भारत में खाया जाने वाला कोई फल बताओ
1 Mango=Aam, Banana=Kela, Apple=Seb, Orange=Santra
2 Grapes=Angoor, Guava=Amrood, Papaya=Papita, Pomegranate=Anar, Watermelon=Tarbuz, Pineapple=Ananas, Coconut=Nariyal
3 Chikoo=Sapota, Custard apple=Sitaphal=Sharifa, Jackfruit=Kathal, Lychee=Litchi, Musk melon=Kharbooja, Pear=Nashpati, Peach=Aadu, Plum=Aloo bukhara, Kiwi
4 Ber=Jujube, Jamun=Java plum, Amla=Indian gooseberry, Wood apple=Bel=Bael, Star fruit=Kamrakh, Passion fruit, Dragon fruit, Avocado, Strawberry, Blueberry, Fig=Anjeer, Date=Khajoor, Tamarind=Imli
5 Karonda, Phalsa, Ramphal, Lakshman phal, Mahua, Chironji=Charoli, Kair=Ker, Pilu, Lasoda=Gunda, Amra, Tadgola=Ice apple=Nungu, Shahtoot=Mulberry, Khejri, Sangri, Kaitha=Kait
? drink | Name a popular Indian drink | भारत का कोई मशहूर पेय बताओ
1 Chai=Tea, Coffee, Lassi, Nimbu pani=Lemonade=Shikanji
2 Masala chai, Filter coffee, Mango shake, Cold coffee, Buttermilk=Chaas, Jaljeera, Aam panna, Thandai
3 Rooh Afza, Frooti, Maaza, Slice, Rasna, Bournvita, Horlicks, Complan, Badam milk, Rose milk, Kesar milk, Falooda, Sugarcane juice=Ganne ka ras, Coconut water=Nariyal pani
4 Thums Up, Limca, Campa Cola, Banta, Sosyo, Bovonto, Neera, Sattu drink=Sattu sharbat, Bael sharbat, Kokum sherbet, Panha, Sol kadhi, Khus sharbat, Gulkand milk, Kahwa, Noon chai, Butter tea
5 Ragi malt, Ragi java, Sambaram, Majjige, Mattha, Imli pani, Aamras, Sitaphal milkshake, Sharjah shake, Sulaimani chai, Irani chai, Cutting chai, Tandoori chai, Kombucha, Handia, Mahua drink, Feni, Toddy, Zutho, Apong, Chhang, Lugdi
? snack | Name an Indian snack or namkeen | भारत का कोई नमकीन या स्नैक बताओ
1 Samosa=Samoosa, Bhujia=Aloo bhujia, Mixture=Namkeen mixture, Sev
2 Kachori, Pakora=Bhajji=Pakoda, Mathri, Chivda=Poha chivda, Murukku=Chakli, Papdi, Khakhra, Thepla
3 Dhokla=Dhokala, Khaman, Fafda, Gathiya, Kodubale, Shankarpara=Shankarpali, Nimki, Namak para, Mathiya, Chorafali, Khara biscuit, Banana chips
4 Boondi, Moong dal, Masala peanuts, Chana jor garam, Roasted chana, Puffed rice, Diet chivda, Sabudana vada, Sabudana khichdi, Papad=Pappadam, Appalam, Vadam, Vathal, Fryums, Kurkure, Bingo
5 Bhakarwadi, Kulkul=Kulkuls, Nevri=Karanji, Achappam, Kuzhalappam, Chekkalu, Janthikalu, Sakinalu, Sarva pindi, Garelu, Thattai, Ribbon pakoda, Omapodi, Kara sev, Butter murukku, Ragi chakli, Aloo lachha, Soya sticks
? ricedish | Name a rice dish from India | भारत का कोई चावल का व्यंजन बताओ
1 Biryani=Biriyani=Briyani, Pulao=Pilaf=Pulav, Fried rice, Khichdi=Khichri
2 Jeera rice, Lemon rice, Curd rice, Rajma chawal, Dal chawal, Chole chawal, Veg pulao, Peas pulao=Matar pulao
3 Pongal=Ven pongal, Bisi bele bath, Sambar rice, Rasam rice, Tamarind rice=Puliyogare, Tomato rice, Coconut rice, Ghee rice, Bagara rice, Tehri, Yakhni pulao, Kashmiri pulao, Prawn pulao
4 Tahiri, Chana pulao, Kabuli pulao, Moti pulao, Zafrani pulao, Kesar pulao, Payasam, Puttu=Pittu, Idiyappam
5 Kanji, Ganji, Pez, Panta bhat=Panta, Pakhal, Ambali, Aval=Avalakki=Poha, Chitranna, Mosaranna, Vangi bath
? breakfast | Name an Indian breakfast dish | भारत का कोई नाश्ता बताओ
1 Poha=Pohe, Idli=Idly, Dosa=Dosai, Aloo paratha=Paratha=Alu paratha
2 Upma=Uppuma, Vada=Vadai, Puri=Poori, Chole bhature=Chana bhatura=Chhole bhature=Chole bhatoora, Puttu=Pittu, Appam=Aappam, Thepla, Dhokla=Dhokala, Uttapam
3 Misal pav, Sabudana khichdi, Pongal=Ven pongal, Rava dosa, Set dosa, Neer dosa, Idiyappam, Khakhra, Handvo, Khaman, Luchi, Pesarattu
4 Puran poli, Nagori halwa, Bedmi puri, Piyaji, Beguni, Chirer pulao, Punugulu, Pathiri, Vattayappam, Adai, Ragi dosa
5 Kalappam, Kuzhi paniyaram, Nei appam, Ada, Kozhukattai, Pidi kozhukattai, Ela ada
? regionaldish | Name a famous Indian dish | भारत का कोई मशहूर व्यंजन बताओ
1 Butter chicken=Murgh makhani, Biryani=Biriyani=Briyani, Dosa=Dosai, Chole bhature=Chana bhatura=Chhole bhature=Chole bhatoora
2 Paneer butter masala, Rogan josh, Dhokla=Dhokala, Rasgulla=Rasogolla=Roshogolla, Vada pav=Wada pav=Vada Pao, Idli sambar, Tandoori chicken, Dal makhani, Palak paneer, Rajma chawal
3 Litti chokha, Misal pav, Chettinad chicken, Fish curry=Machli curry, Poha=Pohe, Dhansak, Undhiyu=Undhiyo, Khandvi, Thepla, Momos, Thukpa=Thuppa, Galouti kebab, Nihari, Haleem, Paya, Korma
4 Malabar parotta, Appam stew, Avial=Aviyal, Thoran, Meen moilee, Kori gassi, Bisi bele bath, Ragi mudde, Akki roti, Pandhra rassa, Kolhapuri mutton, Vindaloo, Xacuti, Sorpotel, Ambot tik, Patra ni macchi
5 Saoji mutton, Bhopali gosht korma, Jungli maas, Laal maas, Safed maas, Gatte ki sabzi, Ker sangri, Dal baati churma, Papad ki sabzi, Mirchi vada, Pyaaz kachori, Mawa kachori, Bhutte ki kees, Tabak maas
? kulfi | Name a kulfi or ice cream flavour popular in India | भारत में मशहूर कोई कुल्फ़ी या आइसक्रीम का स्वाद बताओ
1 Kulfi=Qulfi, Mango, Vanilla, Chocolate
2 Pista, Malai, Kesar, Badam, Butterscotch
3 Rose, Sitaphal, Tender coconut, Rajbhog, Kaju draksh, Anjeer
4 Black currant, Guava, Litchi, Strawberry, Falooda, Paan, Gulkand, Rabri
5 Chikoo, Fig, Dates, Kiwi, Blueberry, Cranberry, Cheesecake, Red velvet, Tiramisu, Bubblegum, Coffee, Caramel, Hazelnut
? veg | Name a vegetable used in Indian cooking | भारतीय खाने में इस्तेमाल होने वाली कोई सब्ज़ी बताओ
1 Potato=Aloo, Onion=Pyaz, Tomato=Tamatar, Cauliflower=Gobhi
2 Brinjal=Baingan, Okra=Bhindi, Spinach=Palak, Cabbage=Patta gobhi, Carrot=Gajar, Peas=Matar
3 Bottle gourd=Lauki, Bitter gourd=Karela, Ridge gourd=Turai, Pumpkin=Kaddu, Radish=Mooli, Fenugreek leaves=Methi, Drumstick=Sahjan, Snake gourd=Chichinda, Ivy gourd=Tindora, Pointed gourd=Parwal, Cucumber=Kheera, Beetroot=Chukandar
4 Colocasia=Arbi, Yam=Suran=Jimikand, Sweet potato=Shakarkandi, Broad beans=Sem, Cluster beans=Gavar, French beans, Cowpea=Lobia, Turnip=Shalgam, Knol khol=Ganth gobhi, Spring onion=Hara pyaz, Capsicum=Shimla mirch, Green chilli=Hari mirch, Amaranth=Chaulai, Mustard greens=Sarson ka saag, Bathua, Purslane=Kulfa
5 Chow chow=Chayote, Banana flower=Kele ka phool, Banana stem=Kele ka tana, Lotus stem=Kamal kakdi, Water chestnut=Singhara, Bamboo shoot=Bans, Spine gourd=Kantola, Ash gourd=Petha, Elephant foot yam=Zimikand, Colocasia leaves=Arbi ke patte
? festivalfood | Name a food made for an Indian festival | भारतीय त्योहार पर बनने वाला कोई खाना बताओ
1 Modak=Modakam, Gujiya=Karanji, Kheer=Payasam=Payasa, Laddu
2 Sewaiyan=Seviyan, Thekua, Pitha, Malpua, Puran poli, Chikki
3 Ariselu=Adhirasam, Anarsa, Nevri, Kulkul, Patishapta, Payesh, Naru, Chakkara pongal, Kozhukattai, Ada
4 Holige=Obbattu, Til laddoo, Ellu unda, Rava laddu, Shankarpali, Chiroti, Kajjikayalu, Karchikai, Dink laddu, Methi laddu, Gond laddu
5 Gulgule, Pua, Khaja, Arisa pitha, Enduri pitha, Manda pitha, Chakuli pitha, Bhapa pitha, Chitoi pitha, Ela ada
? southindian | Name a South Indian dish | दक्षिण भारतीय व्यंजन बताओ
1 Idli=Idly, Dosa=Dosai, Sambar=Sambhar, Vada=Vadai
2 Rasam=Rasam soup, Uttapam, Appam=Aappam, Puttu=Pittu, Upma, Pongal=Ven pongal, Curd rice, Lemon rice
3 Avial=Aviyal, Thoran, Kootu, Bisi bele bath, Ragi mudde, Akki roti, Idiyappam, Neer dosa, Set dosa, Rava dosa, Masala dosa, Pesarattu, Punugulu, Chicken 65, Chettinad chicken, Meen moilee
4 Kerala parotta=Parotta, Kori gassi, Pandi curry, Kadambuttu, Olan=Olan curry, Kaalan, Erissery, Pachadi, Mor kuzhambu, Vathal kuzhambu, Kara kuzhambu, Ennai kathirikai, Paruppu usili, Mysore masala dosa
5 Uppuma, Fish moilee, Kerala fish curry, Idli fry, Dosa podi, Ghee podi idli, Malabar biryani, Thalassery biryani, Ambur biryani, Dindigul biryani
? meat | Name a famous Indian meat dish | भारत का कोई मशहूर मांस का व्यंजन बताओ
1 Butter chicken=Murgh makhani, Chicken biryani, Tandoori chicken, Mutton curry
2 Chicken tikka, Chicken 65, Rogan josh, Nihari, Haleem, Seekh kebab, Fish fry, Prawn curry
3 Laal maas, Kolhapuri mutton, Chettinad chicken, Chicken korma, Mutton korma, Vindaloo, Xacuti, Sorpotel, Dhansak, Galouti kebab, Tunday kebab, Pathar ka gosht, Machher jhol, Shorshe ilish, Chingri malai curry
4 Tabak maas, Safed maas, Jungli maas, Saoji mutton, Bhopali korma, Yakhni, Pasanda, Nargisi kofta, Kakori kebab, Boti kebab, Reshmi kebab, Malai tikka, Afghani chicken
5 Champaran mutton, Mutton sukka, Bangda fry, Bombil fry, Surmai fry, Prawn balchao, Ambot tik, Chicken cafreal, Coorg pandi curry, Kerala beef fry, Beef ularthiyathu
? dryfruit | Name a dry fruit or nut eaten in India | भारत में खाया जाने वाला कोई मेवा या सूखा फल बताओ
1 Almond=Badam, Cashew=Kaju, Pistachio=Pista, Walnut=Akhrot
2 Raisin=Kishmish=Kismis, Date=Khajoor, Fig=Anjeer, Peanut=Moongphali, Coconut=Nariyal
3 Apricot=Khubani, Prune, Makhana=Fox nut, Chilgoza, Charoli=Chironji
4 Pine nut, Hazelnut, Pecan, Brazil nut, Melon seeds, Watermelon seeds, Pumpkin seeds, Sunflower seeds, Flaxseed=Alsi, Sabja=Tukmaria
5 Munakka, Water chestnut=Singhara, Chestnut, Chia seeds, Dried cranberry, Dried blueberry, Betel nut=Supari, Lotus seeds, Amaranth seeds

? curry | Name a famous Indian curry or gravy dish | भारत का कोई मशहूर करी या ग्रेवी वाला व्यंजन बताओ
1 Butter chicken=Murgh makhani, Paneer butter masala, Dal makhani, Chicken tikka masala
2 Rogan josh, Korma, Vindaloo, Chole=Chana masala=Chhole, Rajma=Rajma chawal, Kadhi=Kadhi pakora, Saag, Palak paneer
3 Shahi paneer, Kadai chicken, Chettinad chicken, Laal maas, Dhansak, Nihari, Keema, Aloo gobi, Dum aloo, Malai kofta
4 Sambar=Sambhar, Rasam=Rasam soup, Machher jhol, Xacuti, Cafreal, Kolhapuri mutton, Methi chicken, Do pyaza, Handi, Navratan korma, Makhani, Paya
5 Amti, Kootu, Pulusu, Kosha mangsho, Rezala, Kalia, Shorba, Buna, Tariwala, Sorpotel

? biryanitype | Name a type of biryani | बिरयानी की कोई किस्म बताओ
1 Hyderabadi, Lucknowi=Awadhi, Kolkata, Dum
2 Ambur, Dindigul, Thalassery, Malabar, Kacchi
3 Bhatkali, Memoni, Sindhi, Bombay, Delhi, Muradabadi, Moradabadi
4 Pakki, Tehari, Yakhni, Bohri, Donne, Andhra, Kerala, Kashmiri, Karnataka
5 Bengali, Chettinad, Rawther, Beary, Kutchi, Punjabi, Afghani, Irani, Tikka biryani, Egg biryani, Veg biryani, Paneer biryani

? chutney | Name a chutney or pickle eaten in India | भारत में खाई जाने वाली कोई चटनी या अचार बताओ
1 Mint chutney=Pudina chutney, Coconut chutney, Tamarind chutney=Imli chutney, Mango pickle=Aam ka achar
2 Coriander chutney=Dhaniya chutney, Tomato chutney, Garlic chutney, Peanut chutney=Shengdana chutney, Lemon pickle=Nimbu ka achar, Chilli pickle=Mirchi ka achar
3 Green chutney, Red chutney, Onion chutney, Curry leaf chutney, Amla pickle, Mixed pickle, Garlic pickle, Gongura pickle, Avakaya, Thecha
4 Methi pickle, Lasora pickle, Ker pickle, Mango thokku, Mango chutney, Pineapple chutney, Dates chutney, Amla murabba, Lemon chutney, Tamarind pickle
5 Bamboo shoot pickle, Fish pickle, Prawn pickle, Chicken pickle, Mutton pickle, Tomato pickle, Kairi chutney, Karela achar, Jackfruit pickle, Citron pickle

? ricevariety | Name a variety of rice grown in India | भारत में उगाई जाने वाली चावल की कोई किस्म बताओ
1 Basmati, Sona Masoori=Sona masuri, Ponni, Kolam
2 Gobindobhog, Joha, Ambemohar, Jeerakasala, Navara
3 Matta, Red rice, Black rice, Chak-hao, Kalanamak, Badshah bhog, Tulaipanji
4 Pusa basmati, Seeraga samba, Idli rice, Boiled rice, Brown rice, Swarna, Samba masuri
5 Dubraj, Jaya, Padma, Ratna, Vijaya, Tellahamsa, Kichadi samba, Bangaru teegalu, Jeera samba, Bamboo rice, Red matta, Rosematta, Palakkadan matta, Gobinda bhog, Badsahbhog, Dudheswar, Patni, Surti kolam, 1121 basmati, Pusa basmati 1121, Taraori, Basmati 370, Mushk budji

? fishdish | Name a fish or seafood dish from India | भारत का कोई मछली या समुद्री खाने का व्यंजन बताओ
1 Fish curry=Machli curry, Fish fry, Machher jhol, Prawn curry
2 Amritsari fish, Bombil fry, Surmai fry, Goan fish curry, Meen moilee, Meen pollichathu
3 Shorshe ilish, Ilish bhapa, Doi maach, Chingri malai curry, Chettinad fish curry, Tandoori fish, Fish tikka, Rava fry, Prawn balchao, Prawn koliwada
4 Paturi, Kappa meen, Crab masala, Manga curry, Malvani fish curry, Fish head curry, Prawn masala, Squid masala, Fish pakora, Bangda fry
5 Karimeen pollichathu, Mandeli fry, Paplet fry, Rawas fry, Crab curry, Clam curry, Oyster masala, Lobster curry, Prawn pickle, Fish molee

? raita | Name a raita served in India | भारत में परोसी जाने वाली कोई रायता बताओ
1 Boondi raita, Cucumber raita=Kheera raita, Onion raita=Pyaz raita, Tomato raita
2 Mint raita=Pudina raita, Potato raita=Aloo raita, Carrot raita, Beetroot raita, Spinach raita=Palak raita
3 Pineapple raita, Lauki raita, Pumpkin raita=Kaddu raita, Mixed veg raita, Besan raita, Peanut raita, Sesame raita, Banana raita
4 Apple raita, Pomegranate raita=Anar raita, Coriander raita, Radish raita=Mooli raita, Brinjal raita=Baingan raita, Bhindi raita, Cabbage raita, Sprouts raita
5 Amla raita, Mango raita, Guava raita, Grape raita, Orange raita, Strawberry raita, Corn raita, Peas raita, Sweet potato raita, Papdi raita

? salad | Name a salad served in India | भारत में परोसा जाने वाला कोई सलाद बताओ
1 Kachumber, Green salad, Onion salad, Cucumber salad
2 Tomato salad, Carrot salad, Beetroot salad, Sprouts salad, Fruit salad
3 Kosambari, Khamang kakdi, Lachha pyaz, Sirka pyaz, Mooli salad, Russian salad, Macaroni salad
4 Pachadi, Cabbage salad, Corn salad, Chana salad, Pasta salad, Coleslaw, Bean salad
5 Pineapple salad, Watermelon salad, Papaya salad, Pomegranate salad, Grape salad, Chickpea salad, Sweet corn salad, Fruit chaat, Sundal, Chana chaat

? eggdish | Name an egg dish eaten in India | भारत में खाया जाने वाला कोई अंडे का व्यंजन बताओ
1 Omelette, Egg bhurji=Bhurji, Boiled egg, Egg curry
2 Half fry, Egg masala, Anda paratha, Egg roll, Egg biryani
3 Egg fried rice, Akuri, Egg korma, Nargisi kofta, Egg pakora, Egg dosa, Egg sandwich, Chilli egg
4 Egg roast, Egg thoran, Egg molee, Egg chettinad, Egg 65, Egg drop curry, Scotch egg, Devilled egg, Egg cutlet
5 Egg manchurian, Egg noodles, Egg bhurji pav, Egg appam, Egg puttu, Egg vindaloo, Egg tikka, Egg momo, Egg chop, Egg devil

? winterfood | Name a food eaten in India in winter | भारत में सर्दियों में खाया जाने वाला कोई खाना बताओ
1 Sarson ka saag=Sarson saag=Sarson da saag, Gajar halwa=Gajar ka halwa, Makki roti, Til laddoo
2 Moong dal halwa, Gond laddoo, Panjiri, Pinni, Chikki
3 Bajra roti, Undhiyu=Undhiyo, Methi paratha, Mooli paratha, Bathua, Palak, Khichdi=Khichri, Kadha
4 Gajak, Rewri, Til chikki, Dink laddoo, Atta pinni, Gajar ka achar, Raab
5 Thukpa=Thuppa, Momos, Amla murabba, Methi laddoo, Sonth, Makhana kheer, Bajra khichdi, Lapsi, Kheel, Sattu

? indochinese | Name an Indian Chinese dish | भारतीय चाइनीज़ का कोई व्यंजन बताओ
1 Chow mein, Hakka noodles, Manchurian, Chilli chicken
2 Chilli paneer, Fried rice, Schezwan, Spring roll, Momos
3 Chop suey, American chopsuey, Honey chilli potato, Chilli garlic noodles, Triple rice, Chicken lollipop, Dragon chicken, Crispy corn
4 Schezwan fried rice, Mushroom manchurian, Gobi manchurian, Veg manchurian, Chicken manchurian, Egg drop soup, Hot and sour soup, Manchow soup
5 Veg fried rice, Schezwan noodles, Chilli fish, Chilli mushroom, Pepper chicken, Garlic chicken, Ginger chicken, Lemon chicken, Chilli potato, Honey chilli chicken, Sweet and sour
`);
