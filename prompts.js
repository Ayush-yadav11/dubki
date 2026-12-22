// Dubki question bank. Edit this file to add or change questions.
//
//   # id | English pack name | Hindi pack name
//   ? id | English question | Hindi question | p      (p = people: a unique first name or surname is enough)
//   1 most common answers ... 5 rarest answers, separated by commas; other accepted names follow "="
//
// The tiers are editorial guesses at how often Indian players will say each answer.
// Replace them with real counts once enough people have played.
window.DUBKI_BANK = String.raw`
# cricket | Cricket | क्रिकेट
? ipl | Name an IPL team, past or present | आईपीएल की कोई टीम बताओ, आज की या पुरानी
1 Chennai Super Kings=CSK=Chennai, Mumbai Indians=MI=Mumbai, Royal Challengers Bengaluru=RCB=Royal Challengers Bangalore=Bangalore=Bengaluru
2 Kolkata Knight Riders=KKR=Kolkata, Rajasthan Royals=RR=Rajasthan, Sunrisers Hyderabad=SRH=Hyderabad=Sunrisers, Delhi Capitals=DC=Delhi Daredevils=Delhi=DD
3 Punjab Kings=PBKS=Kings XI Punjab=KXIP=Punjab, Gujarat Titans=GT=Gujarat, Lucknow Super Giants=LSG=Lucknow
4 Deccan Chargers=Deccan, Rising Pune Supergiant=RPS=Rising Pune Supergiants
5 Kochi Tuskers Kerala=Kochi Tuskers=Kochi=Kerala, Pune Warriors India=Pune Warriors=PWI, Gujarat Lions=GL
? odi200 | Name a man who has hit a double century in a one-day international | वनडे इंटरनेशनल में दोहरा शतक लगाने वाला कोई पुरुष बल्लेबाज़ बताओ | p
1 Rohit Sharma=Hitman=Rohit Gurunath Sharma, Sachin Tendulkar=Sachin=Sachin Ramesh Tendulkar
2 Virender Sehwag=Viru=Sehwag
3 Shubman Gill=Gill, Ishan Kishan=Kishan, Chris Gayle=Gayle
4 Glenn Maxwell=Maxwell, Martin Guptill=Guptill
5 Fakhar Zaman=Zaman, Pathum Nissanka=Nissanka
? testcap | Name a man who has captained India in Test cricket | टेस्ट क्रिकेट में भारत का कोई पुरुष कप्तान बताओ | p
1 MS Dhoni=Mahendra Singh Dhoni=Mahi, Virat Kohli, Rohit Sharma, Sourav Ganguly=Dada=Saurav Ganguly
2 Kapil Dev, Rahul Dravid, Sachin Tendulkar, Sunil Gavaskar, Mohammad Azharuddin=Azhar, Shubman Gill
3 Anil Kumble, Ajinkya Rahane, KL Rahul=Lokesh Rahul, Jasprit Bumrah, Virender Sehwag, Mansoor Ali Khan Pataudi=Tiger Pataudi=MAK Pataudi=Nawab Pataudi, Ravi Shastri
4 Bishan Singh Bedi, Ajit Wadekar, Kris Srikkanth=Krishnamachari Srikkanth=K Srikkanth, Dilip Vengsarkar, Gundappa Viswanath=GR Viswanath, Rishabh Pant, Lala Amarnath, CK Nayudu, Vijay Hazare
5 Vinoo Mankad, Polly Umrigar, Nari Contractor, Chandu Borde, Srinivas Venkataraghavan=S Venkataraghavan, Pankaj Roy, Datta Gaekwad, Hemu Adhikari, Ghulam Ahmed, Gulabrai Ramchand=GS Ramchand, Maharajkumar of Vizianagram=Vizzy=Vizianagram, Iftikhar Ali Khan Pataudi
? wc2011 | Name a player in India's 2011 World Cup squad | 2011 वर्ल्ड कप की भारतीय टीम का कोई खिलाड़ी बताओ | p
1 MS Dhoni=Mahendra Singh Dhoni=Mahi, Sachin Tendulkar, Yuvraj Singh=Yuvi
2 Virat Kohli, Virender Sehwag, Gautam Gambhir, Zaheer Khan, Suresh Raina, Harbhajan Singh=Bhajji
3 Ravichandran Ashwin=R Ashwin, Yusuf Pathan
4 Ashish Nehra, Munaf Patel, S Sreesanth=Shanthakumaran Sreesanth
5 Piyush Chawla
? fielding | Name a fielding position in cricket | क्रिकेट में फील्डिंग की कोई पोज़िशन बताओ
1 Slip=First slip=Second slip=Third slip, Wicketkeeper=Keeper=Wicket keeper, Point, Cover=Covers
2 Mid on, Mid off, Long on, Long off, Gully, Square leg, Third man=Deep third, Fine leg, Midwicket=Mid wicket
3 Extra cover, Silly point, Short leg=Forward short leg, Deep midwicket=Deep mid wicket, Short fine leg, Backward point, Deep square leg, Deep point, Bowler
4 Leg slip, Sweeper=Sweeper cover, Silly mid on, Silly mid off, Deep fine leg, Short third man=Short third, Deep cover, Cover point, Deep backward square leg=Deep backward square, Long leg, Short midwicket=Short mid wicket, Short cover, Deep extra cover, Backward square leg
5 Fly slip, Cow corner, Long stop, Leg gully, Straight hit, Bat pad, Backward short leg
? dismissal | Name a way a batter can get out | बल्लेबाज़ के आउट होने का कोई तरीका बताओ
1 Bowled=Clean bowled=Bowled out, Caught=Catch=Catch out=Caught behind=Caught and bowled=C, Run out=Mankad=Runout=Run-out=Mankaded
2 LBW=Leg before wicket=Leg Before Wicket=L.B.W., Stumped=Stumping=Stump out
3 Hit wicket=Hit the wicket
4 Timed out=Time out=Timeout
5 Obstructing the field=Obstruction=Obstructing, Hit the ball twice=Double hit=Double-hit, Handled the ball=Handling the ball=Handled ball, Retired out=Retired=Retiring out
? stadium | Name an Indian stadium that has hosted international cricket | भारत का कोई स्टेडियम बताओ जहाँ इंटरनेशनल क्रिकेट हुआ है
1 Eden Gardens=Kolkata=Eden Garden, Wankhede Stadium=Wankhede=Mumbai, Narendra Modi Stadium=Motera=Ahmedabad=Sardar Patel Stadium
2 M Chinnaswamy Stadium=Chinnaswamy=Bengaluru=Bangalore, MA Chidambaram Stadium=Chepauk=Chennai=Chidambaram, Arun Jaitley Stadium=Feroz Shah Kotla=Kotla=Delhi
3 HPCA Stadium Dharamsala=Dharamsala=Dharamshala=HPCA, Rajiv Gandhi Stadium Hyderabad=Uppal=Hyderabad=Rajiv Gandhi Stadium, IS Bindra Stadium Mohali=Mohali=PCA Stadium, Green Park Kanpur=Green Park=Kanpur, Ekana Stadium Lucknow=Ekana=Lucknow, Sawai Mansingh Stadium=Jaipur=SMS Stadium, DY Patil Stadium=Navi Mumbai=DY Patil
4 Holkar Stadium=Indore=Holkar, VCA Stadium Nagpur=Nagpur=Jamtha=Vidarbha Cricket Association Stadium, MCA Stadium Pune=Pune=Gahunje, JSCA Stadium Ranchi=Ranchi=JSCA, Brabourne Stadium=Brabourne, Niranjan Shah Stadium Rajkot=Rajkot=SCA Stadium=Khandheri, ACA-VDCA Stadium Visakhapatnam=Vizag=Visakhapatnam, Barsapara Stadium Guwahati=Guwahati=Barsapara, Greenfield Stadium Thiruvananthapuram=Trivandrum=Thiruvananthapuram=Greenfield, Barabati Stadium Cuttack=Cuttack=Barabati
5 Captain Roop Singh Stadium Gwalior=Gwalior=Roop Singh Stadium, Keenan Stadium Jamshedpur=Jamshedpur=Keenan, Moin-ul-Haq Stadium Patna=Patna=Moin ul Haq, Sher-i-Kashmir Stadium Srinagar=Srinagar, Barkatullah Khan Stadium Jodhpur=Jodhpur=Barkatullah Khan, Nahar Singh Stadium Faridabad=Faridabad=Nahar Singh, Bombay Gymkhana=Gymkhana Ground, Sector 16 Stadium Chandigarh=Chandigarh=Sector 16, Lal Bahadur Shastri Stadium Hyderabad=Fateh Maidan=LB Stadium, KD Singh Babu Stadium Lucknow=KD Singh Babu, Shaheed Veer Narayan Singh Stadium Raipur=Raipur, Rajiv Gandhi Stadium Dehradun=Dehradun, Jawaharlal Nehru Stadium Kochi=Kochi, Greater Noida Sports Complex=Greater Noida, Gandhi Stadium Jalandhar=Jalandhar=Burlton Park, Kotambi Stadium Vadodara=Vadodara=Baroda=Kotambi
? cricplayer | Name a famous Indian cricketer | भारत का कोई मशहूर क्रिकेटर बताओ | p
1 Sachin Tendulkar=Sachin=Tendulkar, Virat Kohli=Kohli, MS Dhoni=Dhoni=Mahendra Singh Dhoni, Rohit Sharma=Rohit
2 Kapil Dev=Kapil, Sourav Ganguly=Ganguly=Dada, Rahul Dravid=Dravid, Yuvraj Singh=Yuvraj=Yuvi, Sunil Gavaskar=Gavaskar, Anil Kumble=Kumble, Virender Sehwag=Sehwag
3 Harbhajan Singh=Harbhajan=Bhajji, Zaheer Khan=Zaheer, Jasprit Bumrah=Bumrah, Ravichandran Ashwin=Ashwin=R Ashwin, Ravindra Jadeja=Jadeja, Suresh Raina=Raina, Gautam Gambhir=Gambhir, Shikhar Dhawan=Dhawan, Ajinkya Rahane=Rahane, KL Rahul=K L Rahul
4 Mohammad Azharuddin=Azharuddin=Azhar, VVS Laxman=Laxman, Bishan Singh Bedi=Bedi, Erapalli Prasanna=Prasanna, BS Chandrasekhar=Chandrasekhar, Dilip Vengsarkar=Vengsarkar, Ravi Shastri=Shastri, Krishnamachari Srikkanth=Srikkanth, Navjot Singh Sidhu=Sidhu, Vinod Kambli=Kambli, Irfan Pathan, Yusuf Pathan, Ashish Nehra=Nehra, S Sreesanth=Sreesanth, Ishant Sharma=Ishant, Mohammed Shami=Shami, Bhuvneshwar Kumar=Bhuvneshwar, Kuldeep Yadav=Kuldeep, Yuzvendra Chahal=Chahal, Hardik Pandya=Pandya, Rishabh Pant=Pant, Shubman Gill=Gill, Suryakumar Yadav=Suryakumar=SKY, Shreyas Iyer
5 Nayan Mongia=Mongia, Sameer Dighe=Dighe, Deep Dasgupta, WV Raman=Woorkeri Raman, Ajay Ratra=Ratra, Parthiv Patel=Parthiv, Dinesh Karthik=Karthik, Manoj Prabhakar=Prabhakar, Atul Wassan=Wassan, Salil Ankola=Ankola, Abey Kuruvilla=Kuruvilla, Venkatesh Prasad, Debashish Mohanty=Mohanty, Laxmipathy Balaji=Balaji, Ramesh Powar=Powar, Murali Kartik=Kartik, Piyush Chawla=Chawla, Ashok Dinda=Dinda, Jaydev Unadkat=Unadkat, Dhawal Kulkarni=Kulkarni, Mohit Sharma, Arshdeep Singh=Arshdeep, Deepak Chahar, Varun Chakravarthy=Chakravarthy, Ravi Bishnoi=Bishnoi, Axar Patel=Axar, Washington Sundar=Sundar
? womcric | Name an Indian woman cricketer | भारत की कोई महिला क्रिकेटर बताओ | p
1 Mithali Raj=Mithali, Harmanpreet Kaur=Harmanpreet, Smriti Mandhana=Smriti, Jhulan Goswami=Jhulan
2 Shafali Verma=Shafali, Deepti Sharma=Deepti, Richa Ghosh, Renuka Singh=Renuka, Poonam Yadav, Sneh Rana, Radha Yadav
3 Ekta Bisht=Bisht, Rajeshwari Gayakwad=Gayakwad, Veda Krishnamurthy=Veda, Anjum Chopra, Neetu David, Diana Edulji, Shubhangi Kulkarni, Amita Sharma, Rumeli Dhar, Harleen Deol=Harleen, Jemimah Rodrigues=Jemimah, Yastika Bhatia=Yastika, Shreyanka Patil=Shreyanka, Asha Sobhana=Asha, Saika Ishaque=Saika, Amanjot Kaur=Amanjot
4 Nooshin Al Khadeer=Nooshin, Preeti Dimri=Dimri, Reema Malhotra=Reema, Snehal Pradhan, Mamatha Maben=Maben, Hemlata Kala=Kala, Sulakshana Naik=Naik, Thirush Kamini=Kamini, Punam Raut=Punam, Mona Meshram=Meshram, Devika Vaidya=Devika, Taniya Bhatia=Taniya, Meghna Singh=Meghna, Pooja Vastrakar=Pooja, Sabbhineni Meghana=Meghana, Dayalan Hemalatha=Hemalatha, Sushma Verma
5 Shantha Rangaswamy=Rangaswamy, Sudha Shah, Sandhya Agarwal, Chanderkanta Kaul=Kaul, Purnima Rau=Rau, Anju Jain, Fowzieh Khalili=Khalili, Vrinda Bhagat=Bhagat, Reshma Gandhi=Gandhi, Rajni Venugopal, Sravanthi Naidu, Nidhi Buley, Saima Thakor=Saima, Priya Mishra, Shree Charani=Charani, Simran Bahadur=Simran, Kavita Patil, Varsha Raphael
? cricketterm | Name a term used in cricket | क्रिकेट में इस्तेमाल होने वाला कोई शब्द बताओ
1 Wicket=Wickets, Over=Overs, Innings, Run=Runs, Six, Four, Century, Duck
2 Maiden=Maiden over, Bouncer, Yorker, Googly, Hat-trick=Hattrick, Boundary, Extra=Extras, Wide, No ball, Bye=Byes
3 Cover drive=Cover, Pull shot=Pull, Square cut=Cut, Sweep, Hook, Lofted shot=Loft, Reverse sweep, Slog sweep, Flick, Straight drive, Leg glance=Glance
4 Slip, Gully, Point, Third man, Fine leg, Midwicket, Mid on, Mid off, Long on, Long off, Square leg, Silly point, Short leg, Deep cover, Sweeper cover
5 Doosra, Teesra, Carrom ball=Carrom, Leg break=Legbreak, Off break=Offbreak, Arm ball, Chinaman, Reverse swing, Inswing=In swing, Outswing=Out swing, Stumped, Run out, LBW, Free hit, Powerplay, Death overs=Death over, Super over, Duckworth Lewis=DLS, Follow-on, Declaration=Declare, Nightwatchman, All-rounder, Tailender, Pinch hitter, Sledging, Mankading=Mankad, Retired hurt, Timed out, Twelfth man
? cricketnation | Name a country with a national cricket team | क्रिकेट की राष्ट्रीय टीम वाला कोई देश बताओ
1 India, Australia, England, Pakistan
2 South Africa, Sri Lanka, New Zealand, West Indies, Bangladesh
3 Zimbabwe, Afghanistan, Ireland, Kenya, Netherlands=Holland, Scotland, Nepal
4 Namibia, Oman, United Arab Emirates=UAE, United States=USA=America, Canada, Bermuda, Hong Kong, Papua New Guinea=PNG, Uganda, Jersey, Guernsey, Italy, Germany, Denmark
5 Singapore, Malaysia, Qatar, Saudi Arabia, Bahrain, Kuwait, Botswana, Nigeria, Ghana, Tanzania, Rwanda, Argentina, Brazil, Cayman Islands, Bahamas, Panama, Vanuatu, Fiji, Japan, China, Thailand, Indonesia, Philippines, South Korea, Bhutan, Maldives, Myanmar, Iran, Israel, Turkey, Spain, France, Belgium, Portugal, Austria, Norway, Sweden, Finland, Czech Republic, Hungary, Romania, Bulgaria, Greece, Croatia, Serbia, Slovenia, Estonia, Luxembourg, Isle of Man, Gibraltar, Malta, Cyprus, Sierra Leone, Cameroon, Malawi, Mozambique, Zambia, Eswatini, Lesotho, Mali, Seychelles, St Helena, Belize, Costa Rica, Mexico, Chile, Peru, Suriname, Turks and Caicos
? crictrophy | Name a cricket trophy or tournament | क्रिकेट की कोई ट्रॉफी या टूर्नामेंट बताओ
1 World Cup=ICC World Cup=ODI World Cup, IPL=Indian Premier League, T20 World Cup=World T20, Champions Trophy
2 Asia Cup, Ranji Trophy=Ranji, Border-Gavaskar Trophy=Border Gavaskar, Ashes=The Ashes, World Test Championship=WTC, Duleep Trophy=Duleep
3 Vijay Hazare Trophy=Vijay Hazare, Syed Mushtaq Ali Trophy=Syed Mushtaq Ali=SMA, Irani Cup=Irani, Deodhar Trophy=Deodhar, Challenger Trophy, T20 Blast=Vitality Blast, Big Bash League=BBL, Pakistan Super League=PSL
4 Caribbean Premier League=CPL, Bangladesh Premier League=BPL, Lanka Premier League=LPL, SA20, ILT20=International League T20, Major League Cricket=MLC, The Hundred, County Championship, Under-19 World Cup=U19 World Cup, Women's Premier League=WPL, Women's Big Bash League=WBBL
5 Buchi Babu Tournament=Buchi Babu, Moin-ud-Dowlah, Vizzy Trophy=Vizzy, Cooch Behar Trophy=Cooch Behar, Vinoo Mankad Trophy=Vinoo Mankad, Vijay Merchant Trophy=Vijay Merchant, CK Nayudu Trophy=CK Nayudu, NKP Salve Trophy=NKP Salve, Nidahas Trophy=Nidahas, Austral-Asia Cup, Nehru Cup, Titan Cup, Singer Cup, Sharjah Cup, Afro-Asia Cup, Intercontinental Cup, Everest Premier League=EPL Nepal, Global T20 Canada=GT20, Abu Dhabi T10=T10 League, Super Smash, Ford Trophy, Plunket Shield, Sheffield Shield, Marsh Cup, Bob Willis Trophy, Royal London Cup, Maharaja Trophy=Maharaja T20, Tamil Nadu Premier League=TNPL, Karnataka Premier League=KPL, Saurashtra Premier League, Delhi Premier League=DPL, UP T20 League, Rajasthan Premier League=RPL, Andhra Premier League, Baroda T20, Pondicherry T20, Kerala Cricket League=KCL, Bihar Cricket League, Chhattisgarh Cricket League, Dhangadhi Premier League, Nepal T20
? shot | Name a shot a batter plays in cricket | बल्लेबाज़ का खेला जाने वाला कोई शॉट बताओ
1 Cover drive=Cover, Straight drive, Pull, Cut=Square cut, Sweep, Flick
2 Hook, Slog sweep, Reverse sweep, Loft=Lofted shot, Leg glance=Glance, On drive, Off drive, Backfoot punch=Punch
3 Upper cut=Uppercut, Scoop=Paddle scoop, Ramp, Helicopter shot=Helicopter, Switch hit, Late cut, Square drive, Inside out, Step out=Coming down the track, Dilscoop=Dil scoop
4 Paddle sweep, Nudge, Defend=Defence=Block, Leave, Bunt, Dab=Dab shot, Guide, Steer, Whip, Slap, Hoick, Slog
5 Marillier shot=Marillier, Natmeg=Natraj shot, McScoop, Tickler, Lap, Scythe, Ramp shot, Reverse paddle, French cricket cut, Golf swing, Mow, Swing across the line
? stadiumout | Name a cricket ground outside India | भारत से बाहर का कोई क्रिकेट मैदान बताओ
1 Lord's=Home of Cricket, Melbourne Cricket Ground=MCG, Sydney Cricket Ground=SCG, The Oval=Kennington Oval
2 Edgbaston, Old Trafford, Headingley, Trent Bridge, Adelaide Oval, Gabba=Brisbane Cricket Ground, WACA=WACA Ground
3 Newlands, Wanderers, Kingsmead, SuperSport Park=Centurion, R Premadasa Stadium=Premadasa, Galle International Stadium=Galle, Pallekele International Stadium=Pallekele, Eden Park, Basin Reserve, Hagley Oval, Bay Oval, Sinhalese Sports Club=SSC
4 Mirpur=Sher-e-Bangla, Zahur Ahmed Chowdhury Stadium=Chattogram, Sharjah Cricket Stadium=Sharjah, Dubai International Stadium=Dubai, Sheikh Zayed Stadium=Abu Dhabi, Sophia Gardens=Cardiff, Rose Bowl=Ageas Bowl, Bristol County Ground=Bristol, Riverside Ground=Durham, New Road=Worcester, Kensington Oval=Bridgetown, Queen's Park Oval=Port of Spain, Daren Sammy Stadium=Gros Islet, Sir Vivian Richards Stadium=Antigua, Providence Stadium=Guyana, Sabina Park=Kingston, National Stadium Karachi=Karachi, Gaddafi Stadium=Lahore, Rawalpindi Cricket Stadium=Rawalpindi, Multan Cricket Stadium=Multan
5 Manuka Oval=Canberra, Bellerive Oval=Hobart, Optus Stadium=Perth, Marvel Stadium=Docklands, North Sydney Oval, Traeger Park=Alice Springs, Junction Oval, Karen Rolton Oval, University Oval=Dunedin, Seddon Park=Hamilton, McLean Park=Napier, Cobham Oval=Whangarei, Pukekura Park=New Plymouth, Tribhuvan University Ground=Kirtipur, Kinrara Academy Oval=Kuala Lumpur, VRA Ground=Amsterdam, Hazelaarweg=Rotterdam, Mannofield Park=Aberdeen, Grange Cricket Club=Edinburgh, Forthill=Dundee, Castle Avenue=Dublin, Malahide, Stormont=Belfast, Bready, Warner Park=St Kitts, Arnos Vale=St Vincent, Windsor Park=Dominica, Brian Lara Cricket Academy, Tolerance Oval, ICC Academy Ground
? ranji | Name a team that plays in the Ranji Trophy | रणजी ट्रॉफी खेलने वाली कोई टीम बताओ
1 Mumbai=Bombay, Delhi, Karnataka, Tamil Nadu
2 Bengal, Gujarat, Saurashtra, Vidarbha, Madhya Pradesh, Punjab, Railways
3 Rajasthan, Hyderabad, Baroda, Maharashtra, Kerala, Jharkhand, Odisha=Orissa, Haryana, Himachal Pradesh=Himachal, Uttar Pradesh=UP, Services
4 Andhra, Assam, Goa, Chhattisgarh, Tripura, Jammu and Kashmir=Jammu & Kashmir, Uttarakhand, Bihar
5 Pondicherry=Puducherry, Chandigarh, Meghalaya, Nagaland, Mizoram, Sikkim, Arunachal Pradesh, Manipur
? commentator | Name a cricket commentator | क्रिकेट का कोई कमेंटेटर बताओ | p
1 Harsha Bhogle=Harsha, Sunil Gavaskar=Gavaskar, Ravi Shastri=Shastri, Sanjay Manjrekar=Manjrekar
2 Aakash Chopra=Chopra, Wasim Akram=Akram, Waqar Younis=Waqar, Nasser Hussain=Hussain, Michael Atherton=Atherton, Ian Bishop=Bishop, Mark Nicholas=Nicholas, Danny Morrison=Morrison
3 Pommie Mbangwa=Mbangwa, Shaun Pollock=Pollock, Graeme Swann=Swann, Kevin Pietersen=Pietersen, Deep Dasgupta, Murali Kartik=Kartik, Laxman Sivaramakrishnan=Sivaramakrishnan, Anjum Chopra, Mel Jones, Lisa Sthalekar=Sthalekar, Isa Guha=Guha, Matthew Hayden=Hayden, Mark Waugh, Simon Doull=Doull
4 Tony Greig=Greig, Richie Benaud=Benaud, Geoffrey Boycott=Boycott, David Lloyd=Bumble, Michael Holding=Holding, Shane Warne=Warne, Adam Gilchrist=Gilchrist, Brian Lara=Lara, Navjot Singh Sidhu=Sidhu, Ramiz Raja=Rameez Raja, Athar Ali Khan, Russel Arnold=Arnold, Ian Chappell=Chappell
5 Bill Lawry=Lawry, Mark Taylor, Michael Slater=Slater, Damien Fleming=Fleming, Brett Lee=Lee, Kerry O'Keeffe=Skull, Jim Maxwell=Maxwell, Jonathan Agnew=Aggers, Henry Blofeld=Blowers, Christopher Martin-Jenkins=CMJ, Alan Wilkins=Wilkins, Mike Haysman=Haysman, Kepler Wessels=Wessels, Jonty Rhodes=Rhodes, David Gower=Gower, Nick Knight=Knight, Mark Butcher=Butcher, Rob Key, Eoin Morgan=Morgan, Niall O'Brien
? umpire | Name a cricket umpire | क्रिकेट का कोई अंपायर बताओ | p
1 Simon Taufel=Taufel, Aleem Dar=Dar, Billy Bowden=Bowden, Steve Bucknor=Bucknor
2 Rudi Koertzen=Koertzen, Daryl Harper=Harper, Kumar Dharmasena=Dharmasena, Nitin Menon=Menon, Marais Erasmus=Erasmus, Richard Illingworth=Illingworth
3 Chris Gaffaney=Gaffaney, Paul Reiffel=Reiffel, Rod Tucker=Tucker, Bruce Oxenford=Oxenford, Ian Gould=Gould, Tony Hill=Hill, Asad Rauf=Rauf, S Venkataraghavan=Venkataraghavan, Anil Chaudhary=Chaudhary, Virender Sharma
4 Dickie Bird=Bird, David Shepherd=Shepherd, Piloo Reporter=Reporter, VK Ramaswamy=Ramaswamy, K Hariharan=Hariharan, AV Jayaprakash=Jayaprakash, S Ravi=Ravi, Nigel Llong=Llong, Michael Gough=Gough, Joel Wilson=Wilson, Ahsan Raza=Raza, Sharfuddoula, Adrian Holdstock=Holdstock, Allahudien Paleker=Paleker, Bongani Jele=Jele, Langton Rusere=Rusere, Gazi Sohel=Sohel
5 KN Ananthapadmanabhan=Ananthapadmanabhan, Yeshwant Barde=Barde, Ulhas Gandhe=Gandhe, Sadashiv Iyer=Iyer, Jayaraman Madanagopal=Madanagopal, Rohan Pandit=Pandit, Vineet Kulkarni=Kulkarni, Pashchim Pathak=Pathak, Akshay Totre=Totre, Tapan Sharma, Navdeep Singh, Mohamad Rafi=Rafi
? iplcap | Name someone who has captained an IPL team | आईपीएल की किसी टीम का कप्तान रहा कोई खिलाड़ी बताओ | p
1 MS Dhoni=Dhoni, Rohit Sharma=Rohit, Virat Kohli=Kohli, Gautam Gambhir=Gambhir
2 Sachin Tendulkar=Sachin, Sourav Ganguly=Ganguly, Rahul Dravid=Dravid, Virender Sehwag=Sehwag, KL Rahul=K L Rahul, Hardik Pandya=Pandya, Sanju Samson=Samson
3 Shane Warne=Warne, Adam Gilchrist=Gilchrist, Ricky Ponting=Ponting, AB de Villiers=ABD, Kane Williamson=Williamson, Steve Smith, David Warner=Warner, Pat Cummins=Cummins, Shreyas Iyer=Iyer, Rishabh Pant=Pant, Shubman Gill=Gill, Ajinkya Rahane=Rahane, Yuvraj Singh=Yuvraj, Kumar Sangakkara=Sangakkara, Daniel Vettori=Vettori, Brendon McCullum=McCullum
4 Suresh Raina=Raina, Harbhajan Singh=Harbhajan, Anil Kumble=Kumble, Ravichandran Ashwin=Ashwin, Eoin Morgan=Morgan, Aaron Finch=Finch, Faf du Plessis=du Plessis, Quinton de Kock=de Kock, Aiden Markram=Markram, Nicholas Pooran=Pooran, Shikhar Dhawan=Dhawan, Mayank Agarwal, Kieron Pollard=Pollard, Dwayne Bravo=Bravo, Jason Holder=Holder, Mahela Jayawardene=Jayawardene, Ross Taylor
5 Rajat Patidar=Patidar, Axar Patel=Axar, Ruturaj Gaikwad=Gaikwad, Nitish Rana=Rana, David Miller=Miller, Glenn Maxwell=Maxwell, Tilak Varma=Varma
? iplforeign | Name a cricketer from outside India who has played in the IPL | भारत से बाहर का कोई क्रिकेटर बताओ जो आईपीएल में खेला हो | p
1 AB de Villiers=ABD, Chris Gayle=Gayle, David Warner=Warner, Kieron Pollard=Pollard
2 Shane Watson=Watson, Sunil Narine=Narine, Andre Russell=Russell, Jos Buttler=Buttler, Rashid Khan, Pat Cummins=Cummins, Steve Smith, Glenn Maxwell=Maxwell
3 Mitchell Starc=Starc, Trent Boult=Boult, Kagiso Rabada=Rabada, Quinton de Kock=de Kock, Faf du Plessis=du Plessis, Kane Williamson=Williamson, Brendon McCullum=McCullum, Dwayne Bravo=Bravo, Lasith Malinga=Malinga, Kumar Sangakkara=Sangakkara, Mahela Jayawardene=Jayawardene, Tillakaratne Dilshan=Dilshan
4 Aaron Finch=Finch, Travis Head=Head, Mitchell Marsh=Marsh, Cameron Green=Green, Tim David, Marcus Stoinis=Stoinis, Adam Zampa=Zampa, Josh Hazlewood=Hazlewood, Imran Tahir=Tahir, Lungi Ngidi=Ngidi, Anrich Nortje=Nortje, Marco Jansen=Jansen, David Miller=Miller, Heinrich Klaasen=Klaasen, Aiden Markram=Markram, Shimron Hetmyer=Hetmyer, Nicholas Pooran=Pooran, Jason Holder=Holder, Evin Lewis=Lewis, Lendl Simmons=Simmons, Shakib Al Hasan=Shakib, Mustafizur Rahman=Mustafizur, Mohammad Nabi=Nabi, Mujeeb Ur Rahman=Mujeeb, Rahmanullah Gurbaz=Gurbaz, Wanindu Hasaranga=Hasaranga, Maheesh Theekshana=Theekshana, Matheesha Pathirana=Pathirana
5 Eoin Morgan=Morgan, Sam Curran, Tom Curran, Ben Stokes=Stokes, Jofra Archer=Archer, Jonny Bairstow=Bairstow, Jason Roy=Roy, Alex Hales=Hales, Sam Billings=Billings, Liam Livingstone=Livingstone, Harry Brook=Brook, Phil Salt=Salt, Will Jacks=Jacks, Moeen Ali=Moeen, Adil Rashid=Rashid, Chris Woakes=Woakes, Mark Wood, Dawid Malan=Malan, James Vince=Vince, Daniel Sams, Nathan Ellis, Josh Inglis=Inglis, Tim Seifert=Seifert, Finn Allen, Devon Conway=Conway, Glenn Phillips=Phillips, Mitchell Santner=Santner, Ish Sodhi=Sodhi, Lockie Ferguson=Ferguson, Matt Henry, Kyle Jamieson=Jamieson, Adam Milne=Milne, Jimmy Neesham=Neesham, Mark Chapman=Chapman, Rachin Ravindra=Rachin, Daryl Mitchell, Michael Bracewell=Bracewell, Tim Southee=Southee
? testcen | Name an Indian batter who has scored a century in Test cricket | टेस्ट क्रिकेट में शतक लगाने वाला कोई भारतीय बल्लेबाज़ बताओ | p
1 Sachin Tendulkar=Sachin, Virat Kohli=Kohli, Rahul Dravid=Dravid, Sunil Gavaskar=Gavaskar
2 Virender Sehwag=Sehwag, Sourav Ganguly=Ganguly, VVS Laxman=Laxman, MS Dhoni=Dhoni, Rohit Sharma=Rohit, Cheteshwar Pujara=Pujara
3 Mohammad Azharuddin=Azharuddin, Dilip Vengsarkar=Vengsarkar, Gautam Gambhir=Gambhir, Yuvraj Singh=Yuvraj, Suresh Raina=Raina, Anil Kumble=Kumble, Harbhajan Singh=Harbhajan, Kapil Dev, Krishnamachari Srikkanth=Srikkanth, Ravi Shastri=Shastri, Sanjay Manjrekar
4 Ravindra Jadeja=Jadeja, Ravichandran Ashwin=Ashwin, Rishabh Pant=Pant, Ajinkya Rahane=Rahane, KL Rahul=K L Rahul, Shikhar Dhawan=Dhawan, Murali Vijay=Vijay, Shreyas Iyer=Iyer, Shubman Gill=Gill, Yashasvi Jaiswal=Jaiswal, Mayank Agarwal, Karun Nair, Wriddhiman Saha=Saha, Ajay Ratra, Irfan Pathan, Jayant Yadav, Vinod Kambli=Kambli, Navjot Singh Sidhu=Sidhu
5 Polly Umrigar=Umrigar, Vinoo Mankad=Mankad, Pankaj Roy, Chandu Borde, Ajit Wadekar=Wadekar, Dilip Sardesai=Sardesai, Vijay Manjrekar, Brijesh Patel, Sandeep Patil, Arun Lal, Woorkeri Raman=WV Raman, Praveen Amre, Deep Dasgupta, Vijay Hazare, Gulabrai Ramchand, Dattu Phadkar=Phadkar, Vijay Merchant, Mushtaq Ali, Lala Amarnath, CK Nayudu, Rusi Modi, Nari Contractor, Salim Durani, Abbas Ali Baig, Budhi Kunderan, Farokh Engineer, Eknath Solkar, Syed Abid Ali, Surinder Amarnath, Gundappa Viswanath=Viswanath, Yashpal Sharma, Kirti Azad
? t20league | Name a T20 cricket league anywhere in the world | दुनिया की कोई टी20 क्रिकेट लीग बताओ
1 IPL=Indian Premier League, BBL=Big Bash League, PSL=Pakistan Super League, CPL=Caribbean Premier League
2 BPL=Bangladesh Premier League, LPL=Lanka Premier League, SA20, ILT20=International League T20, The Hundred, MLC=Major League Cricket
3 TNPL=Tamil Nadu Premier League, Vitality Blast=T20 Blast, Super Smash, Abu Dhabi T10=T10 League, Women's Premier League=WPL, Women's Big Bash League=WBBL, Global T20 Canada=GT20
4 KPL=Karnataka Premier League, Delhi Premier League=DPL, UP T20 League, Rajasthan Premier League=RPL, Madhya Pradesh League=MPL, Andhra Premier League, Saurashtra Premier League, Pondicherry T20, Baroda T20, Bengal Pro T20, Maharaja Trophy, Kerala Cricket League, Bihar Cricket League, Maharashtra Premier League
5 Everest Premier League=EPL Nepal, Nepal T20, Dhangadhi Premier League, Qatar T20, Oman D20, Zim Afro T10=Zim Afro, CSA T20 Challenge, European Cricket Series=ECS, Kashmir Premier League, Chhattisgarh Cricket League, Sindh Premier League
? cricketer2 | Name a famous cricketer from outside India | भारत से बाहर का कोई मशहूर क्रिकेटर बताओ | p
1 AB de Villiers=ABD, Chris Gayle=Gayle, Shane Warne=Warne, Ricky Ponting=Ponting
2 Brian Lara=Lara, Jacques Kallis=Kallis, Kumar Sangakkara=Sangakkara, Muttiah Muralitharan=Muralitharan=Murali, Wasim Akram=Akram, Imran Khan, Steve Waugh, Adam Gilchrist=Gilchrist
3 Glenn McGrath=McGrath, Brett Lee=Lee, Matthew Hayden=Hayden, Michael Clarke=Clarke, Ian Botham=Botham, Viv Richards=Richards, Curtly Ambrose=Ambrose, Courtney Walsh=Walsh, Allan Border=Border, Steve Smith, Joe Root=Root, Kane Williamson=Williamson, Babar Azam=Babar, Shakib Al Hasan=Shakib, Dale Steyn=Steyn, Kagiso Rabada=Rabada, Mitchell Starc=Starc, Ben Stokes=Stokes, Jos Buttler=Buttler
4 James Anderson=Anderson, Stuart Broad=Broad, Alastair Cook=Cook, Graeme Smith, Hashim Amla=Amla, Faf du Plessis=du Plessis, Ross Taylor, Brendon McCullum=McCullum, Daniel Vettori=Vettori, Mahela Jayawardene=Jayawardene, Tillakaratne Dilshan=Dilshan, Younis Khan, Misbah-ul-Haq=Misbah, Inzamam-ul-Haq=Inzamam, Waqar Younis=Waqar, Shoaib Akhtar=Shoaib, Saeed Anwar, Andy Flower=Flower, Heath Streak=Streak, Kevin Pietersen=Pietersen, Andrew Flintoff=Flintoff, Michael Vaughan=Vaughan, Graeme Swann=Swann
5 Chaminda Vaas=Vaas, Lasith Malinga=Malinga, Angelo Mathews=Mathews, Sanath Jayasuriya=Jayasuriya, Aravinda de Silva, Arjuna Ranatunga=Ranatunga, Rangana Herath=Herath, Mushfiqur Rahim, Mashrafe Mortaza=Mortaza, Mustafizur Rahman=Mustafizur, Tamim Iqbal=Tamim, Mahmudullah, Rashid Khan, Mohammad Nabi=Nabi, Asghar Afghan, Grant Flower, Alistair Campbell, Brendan Taylor=Taylor, Sean Williams, Sikandar Raza=Raza, Tatenda Taibu=Taibu, Ray Price, Paul Stirling=Stirling, Kevin O'Brien, Niall O'Brien, Trent Johnston, William Porterfield=Porterfield, Ed Joyce, Boyd Rankin, Tim Murtagh, Ryan ten Doeschate=ten Doeschate, Roelof van der Merwe=van der Merwe, Paras Khadka=Khadka, Sandeep Lamichhane=Lamichhane, David Wiese=Wiese, Gerhard Erasmus=Erasmus, Assad Vala, Charles Amini, Tony Ura, Norman Vanua

# filmein | Films | फ़िल्में
? srk | Name a film Shah Rukh Khan has acted in | शाहरुख़ ख़ान की कोई फ़िल्म बताओ
1 Dilwale Dulhania Le Jayenge=DDLJ=Dilwale Dulhaniya Le Jayenge, Kuch Kuch Hota Hai=KKHH=Kuch Kuch Hota Hain, Jawan, Pathaan, Chennai Express, Om Shanti Om
2 Kabhi Khushi Kabhie Gham=K3G=KKKG=Kabhi Khushi Kabhi Gham, Chak De India=Chak De, Don, Kal Ho Naa Ho=KHNH, Devdas, Baazigar, Main Hoon Na, My Name Is Khan, Dunki, Raees, Darr
3 Swades, Dil To Pagal Hai=DTPH, Veer-Zaara=Veer Zara, Mohabbatein, Karan Arjun, Happy New Year, Dilwale, Zero, Ra.One=Ra One, Fan, Dear Zindagi, Jab Tak Hai Jaan, Rab Ne Bana Di Jodi, Don 2, Kabhi Alvida Naa Kehna=KANK, Jab Harry Met Sejal, Pardes
4 Dil Se, Deewana, Kabhi Haan Kabhi Naa, Koyla, Yes Boss, Baadshah, Asoka=Ashoka, Josh, Chalte Chalte, Anjaam, Paheli, Billu=Billu Barber, Raju Ban Gaya Gentleman, Phir Bhi Dil Hai Hindustani, Duplicate, Ram Jaane, Trimurti, Brahmastra
5 Maya Memsaab, Hey Ram, Oh Darling Yeh Hai India, King Uncle, Chamatkar, Dil Aashna Hai, English Babu Desi Mem, Chaahat, Guddu, Zamaana Deewana, One 2 Ka 4, Hum Tumhare Hain Sanam, Idiot, In Which Annie Gives It Those Ones, Army, Shakti The Power=Shakti
? aamir | Name a film Aamir Khan has acted in | आमिर ख़ान की कोई फ़िल्म बताओ
1 3 Idiots=Three Idiots, Dangal, PK, Lagaan
2 Taare Zameen Par=TZP=Tare Zameen Par, Ghajini, Rang De Basanti=RDB=Rang De Basanti, Dhoom 3, Laal Singh Chaddha, Sitaare Zameen Par
3 Dil Chahta Hai=DCH, Raja Hindustani, Sarfarosh, Fanaa, Andaz Apna Apna, Thugs of Hindostan, Ghulam, Qayamat Se Qayamat Tak=QSQT=Qayamat Se Qayamat, Ishq, Secret Superstar
4 Jo Jeeta Wohi Sikandar=JJWS=Jo Jeeta Wohi Sikander, Dil, Rangeela, Talaash, Mangal Pandey=Mangal Pandey The Rising=The Rising, Dil Hai Ke Manta Nahin, Mann, Mela, Hum Hain Rahi Pyar Ke, Akele Hum Akele Tum, Dhobi Ghat
5 Raakh, Holi, 1947 Earth=Earth, Baazi, Love Love Love, Awwal Number, Tum Mere Ho, Deewana Mujh Sa Nahin, Jawani Zindabad, Afsana Pyar Ka, Isi Ka Naam Zindagi, Daulat Ki Jung, Parampara, Aatank Hi Aatank, Yaadon Ki Baaraat
? amitabh | Name a film Amitabh Bachchan has acted in | अमिताभ बच्चन की कोई फ़िल्म बताओ
1 Sholay, Don, Deewaar, Kabhi Khushi Kabhie Gham=K3G=KKKG=Kabhi Khushi Kabhi Gham
2 Zanjeer, Agneepath, Baghban, Coolie, Piku, Pink, Mohabbatein, Amar Akbar Anthony, Silsila, Kalki 2898 AD=Kalki
3 Anand, Black, Paa, Sarkar, Bunty Aur Babli, Sooryavansham, Shahenshah, Namak Halaal, Chupke Chupke, Hum, Abhimaan, Kabhi Kabhie, Muqaddar Ka Sikandar, Brahmastra, Jhund, 102 Not Out, Uunchai, Badla
4 Kaala Patthar, Trishul, Laawaris, Namak Haraam, Satte Pe Satta, Shakti, Naseeb, Mard, Mili, Bemisaal, Bhoothnath, Cheeni Kum, Khuda Gawah, Kaalia, Suhaag, Do Aur Do Paanch, Bade Miyan Chote Miyan, Lakshya, Waqt, Khakee, Gulabo Sitabo, Te3n=Teen, Wazir, Aankhen, Sharaabi, The Great Gambler=Great Gambler
5 Saat Hindustani, Reshma Aur Shera, Parwana, Bombay to Goa, Saudagar, Majboor, Manzil, Alaap, Barsaat Ki Ek Raat, Jurmana, Main Azaad Hoon, Ajooba, Indrajeet, Aks, The Last Lear=Last Lear, Shamitabh, The Great Gatsby=Great Gatsby, Mrityudata, Lal Baadshah, Nastik, Pukar, Andha Kanoon, Mahaan, Desh Premee, Ganga Ki Saugandh, Kasauti, Faraar, Benaam, Do Anjaane, Pyar Ki Kahani, Ek Nazar, Bansi Birju
? rajamouli | Name a film directed by SS Rajamouli | एस एस राजामौली की निर्देशित कोई फ़िल्म बताओ
1 RRR=Rise Roar Revolt, Baahubali The Beginning=Baahubali=Baahubali 1=Baahubali Part 1=Baahubali the Beginning
2 Baahubali The Conclusion=Baahubali 2=Baahubali Part 2=Baahubali 2 The Conclusion
3 Eega=Makkhi=Eecha, Magadheera=Magadheerudu
4 Vikramarkudu=Vikramarkudu, Chatrapathi=Chatrapati, Maryada Ramanna=Maryada Ramanna, Yamadonga, Simhadri
5 Student No 1=Student Number One=Student No.1, Sye=Sye Telugu
? deepika | Name a film Deepika Padukone has acted in | दीपिका पादुकोण की कोई फ़िल्म बताओ
1 Om Shanti Om, Chennai Express, Padmaavat=Padmavati=Padmavat, Pathaan, Yeh Jawaani Hai Deewani=YJHD=Yeh Jawani Hai Deewani
2 Bajirao Mastani, Ram-Leela=Goliyon Ki Raasleela Ram Leela, Piku, Jawan, Kalki 2898 AD=Kalki, Fighter, Cocktail, Chhapaak, Happy New Year
3 Tamasha, Love Aaj Kal, Gehraiyaan, 83, Race 2, Bachna Ae Haseeno, Housefull, Singham Again, xXx Return of Xander Cage=xXx
4 Finding Fanny, Desi Boyz, Break Ke Baad, Aarakshan, Chandni Chowk to China, Karthik Calling Karthik, Lafangey Parindey, Kochadaiiyaan, Cirkus, Brahmastra
5 Aishwarya, Khelein Hum Jee Jaan Sey, Billu=Billu Barber, Main Aur Mrs Khanna, Dum Maaro Dum, Bombay Talkies
? villain | Name a famous villain from a Hindi film | हिंदी फ़िल्मों का कोई मशहूर विलेन किरदार बताओ
1 Gabbar Singh=Gabbar=Gabbar Singh, Mogambo=Mogambo
2 Shakaal=Shakal, Crime Master Gogo=Gogo=Crime Master Gogo, Alauddin Khilji=Khilji=Allauddin Khilji=Allaudin Khilji, Kancha Cheena=Kancha=Kancha Cheena
3 Dr Dang=Doctor Dang, Langda Tyagi, Teja, Ramadhir Singh, Jim, Sikandar Khilji
4 Bad Man=Badman, Lajja Shankar Pandey, Gokul Pandit, Bhiku Mhatre, Balwant Rai=Balwant Rai Chautala, Jaikant Shikre, Lion=Loin, Rauf Lala, Chedi Singh, Raaka, Captain Russell, Sir Judah=Judah
5 Katya=Kaatya, Jagira, Kesariya Vilayati, Maharani, Jagavar Chaudhary=Jagavar, General Dong=Dong, Ballu, Bulla, Sukhi Lala
? filmfare | Name a film that won the Filmfare Award for Best Film | फ़िल्मफ़ेयर का बेस्ट फ़िल्म अवॉर्ड जीतने वाली कोई फ़िल्म बताओ
1 Dilwale Dulhania Le Jayenge=DDLJ=Dilwale Dulhaniya Le Jayenge, 3 Idiots=Three Idiots, Lagaan, Dangal, Gully Boy
2 Kuch Kuch Hota Hai=KKHH=Kuch Kuch Hota Hain, Mother India, Devdas, Taare Zameen Par=TZP=Tare Zameen Par, Rang De Basanti=RDB=Rang De Basanti, Queen, Bhaag Milkha Bhaag=BMB=Bhag Milkha Bhag, Barfi, Hum Aapke Hain Koun=HAHK, Zindagi Na Milegi Dobara=ZNMD=Zindagi Na Milegi Dobara, 12th Fail=Twelfth Fail, Laapataa Ladies
3 Mughal-e-Azam, Deewaar, Veer-Zaara=Veer Zara, Raazi, Bajirao Mastani, Shershaah, Gangubai Kathiawadi=Gangubai, Black, Jodhaa Akbar, Dabangg, Kaho Naa Pyaar Hai=KNPH, Koi Mil Gaya=KMG, Anand, Raja Hindustani, Dil To Pagal Hai=DTPH, Hum Dil De Chuke Sanam=HDDCS=Hum Dil De Chuke Sanam, Maine Pyar Kiya=MPK
4 Hindi Medium, Thappad, Guide, Aradhana, Qayamat Se Qayamat Tak=QSQT=Qayamat Se Qayamat, Jo Jeeta Wohi Sikandar=JJWS=Jo Jeeta Wohi Sikander, Lamhe, Ghayal, Ram Teri Ganga Maili, Hum Hain Rahi Pyar Ke, Khubsoorat, Madhumati, Do Bigha Zamin, Shakti, Bandini, Upkar, Ardh Satya
5 Boot Polish, Jagriti, Jhanak Jhanak Payal Baaje, Sujata, Jis Desh Mein Ganga Behti Hai, Sahib Bibi Aur Ghulam, Dosti, Himalay Ki God Mein=Himalaya Ki God Mein, Brahmachari, Khilona, Be-Imaan=Beimaan, Anuraag, Rajnigandha, Mausam, Bhumika, Main Tulsi Tere Aangan Ki, Junoon, Kalyug, Sparsh
? salman | Name a film Salman Khan has acted in | सलमान ख़ान की कोई फ़िल्म बताओ
1 Maine Pyar Kiya, Hum Aapke Hain Koun=HAHK, Bajrangi Bhaijaan, Dabangg
2 Hum Saath Saath Hain, Karan Arjun, Judwaa, Hum Dil De Chuke Sanam=HDDCS=Hum Dil De Chuke Sanam, Tere Naam, Sultan, Tiger Zinda Hai, Andaz Apna Apna
3 Pyar Kiya To Darna Kya, Biwi No 1, Mujhse Shaadi Karogi, No Entry, Partner, Wanted, Bodyguard, Ek Tha Tiger, Prem Ratan Dhan Payo, Bharat, Tiger 3, Saajan, Jeet, Judaai, Race 3
4 Chal Mere Bhai, Har Dil Jo Pyar Karega, Kahin Pyaar Na Ho Jaaye, Chori Chori Chupke Chupke, Tumko Na Bhool Paayenge, Yeh Hai Jalwa, Hello Brother, Auzaar, Bandhan, Jab Pyaar Kisise Hota Hai, Dulhan Hum Le Jayenge, Ready, Veer, London Dreams, Yuvvraaj, God Tussi Great Ho, Dabangg 2, Dabangg 3, Radhe, Kisi Ka Bhai Kisi Ki Jaan, Antim, Tubelight
5 Veergati, Nishchay, Jaagruti, Pathar Ke Phool, Chandra Mukhi, Sangdil Sanam, Salaami, Andolan, Chaand Kaa Tukdaa, Ek Ladka Ek Ladki, Suryavanshi, Baaghi, Sanam Bewafa, Love, Kurbaan, Hello
? hrithik | Name a film Hrithik Roshan has acted in | ऋतिक रोशन की कोई फ़िल्म बताओ
1 Kaho Naa Pyaar Hai, Kabhi Khushi Kabhie Gham=K3G=KKKG=Kabhi Khushi Kabhi Gham, Koi Mil Gaya=KMG, Krrish
2 Dhoom 2, Jodhaa Akbar, Zindagi Na Milegi Dobara=ZNMD=Zindagi Na Milegi Dobara, Agneepath, War, Super 30
3 Fiza, Mission Kashmir, Lakshya, Bang Bang, Kaabil, Vikram Vedha, Fighter, Krrish 3
4 Main Prem Ki Diwani Hoon, Mujhse Dosti Karoge, Kites, Guzaarish, Mohenjo Daro, Luck By Chance
5 Na Tum Jaano Na Hum, Aap Mujhe Achhe Lagne Lage
? ranbir | Name a film Ranbir Kapoor has acted in | रणबीर कपूर की कोई फ़िल्म बताओ
1 Rockstar, Barfi, Yeh Jawaani Hai Deewani=YJHD=Yeh Jawani Hai Deewani, Sanju, Animal
2 Wake Up Sid, Ajab Prem Ki Ghazab Kahani, Raajneeti, Tamasha, Ae Dil Hai Mushkil, Brahmastra, Tu Jhoothi Main Makkaar
3 Saawariya, Bachna Ae Haseeno, Rocket Singh, Anjaana Anjaani, Jagga Jasoos, Bombay Talkies
4 Besharam, Bombay Velvet, Shamshera
5 Ramayana, Love and War
? actress | Name a Hindi film actress | हिंदी फ़िल्मों की कोई अभिनेत्री बताओ | p
1 Deepika Padukone, Alia Bhatt, Katrina Kaif, Aishwarya Rai
2 Madhuri Dixit, Kajol, Rani Mukerji, Priyanka Chopra, Kareena Kapoor, Sridevi, Vidya Balan
3 Juhi Chawla, Karisma Kapoor, Tabu, Preity Zinta, Anushka Sharma, Kriti Sanon, Shraddha Kapoor, Kangana Ranaut, Sonam Kapoor, Jacqueline Fernandez
4 Rekha, Hema Malini, Jaya Bachchan, Sharmila Tagore, Waheeda Rehman, Nutan, Meena Kumari, Sadhana, Zeenat Aman, Parveen Babi, Dimple Kapadia, Amrita Singh, Raveena Tandon, Urmila Matondkar, Manisha Koirala, Ameesha Patel, Bipasha Basu, Lara Dutta, Sara Ali Khan, Janhvi Kapoor, Ananya Panday, Kiara Advani, Disha Patani, Taapsee Pannu, Bhumi Pednekar, Richa Chadha, Sanya Malhotra
5 Mala Sinha, Vyjayanthimala, Nargis, Suraiya, Madhubala, Geeta Bali, Nimmi, Bina Rai, Shabana Azmi, Smita Patil, Deepti Naval, Tanuja, Pooja Bhatt, Farah Naaz, Saira Banu, Mumtaz, Aruna Irani, Asha Parekh, Nanda, Kalpana Mohan
? director | Name a Hindi film director | हिंदी फ़िल्मों का कोई निर्देशक बताओ | p
1 Rajkumar Hirani=Hirani, Sanjay Leela Bhansali=Bhansali, Karan Johar, Rohit Shetty
2 Yash Chopra, Manmohan Desai, Ramesh Sippy, Vidhu Vinod Chopra, Anurag Kashyap, Zoya Akhtar, Farhan Akhtar, Imtiaz Ali, Kabir Khan, Ayan Mukerji, Siddharth Anand, Aditya Chopra
3 Prakash Jha, Ram Gopal Varma, Mahesh Bhatt, Subhash Ghai, David Dhawan, Indra Kumar, Sooraj Barjatya, Ashutosh Gowariker, Anubhav Sinha, Sriram Raghavan, Vishal Bhardwaj, Dibakar Banerjee, Shoojit Sircar, Anurag Basu, Meghna Gulzar, Gauri Shinde, Nitesh Tiwari, Sujoy Ghosh, Abbas-Mustan, Rajkumar Santoshi
4 Bimal Roy, Mehboob Khan, Guru Dutt, Raj Kapoor, Vijay Anand, BR Chopra, Shakti Samanta, Manoj Kumar, Hrishikesh Mukherjee, Basu Chatterjee, Sai Paranjpye, Govind Nihalani, Shyam Benegal, Sudhir Mishra, Ketan Mehta, Kundan Shah, Aziz Mirza, Vikramaditya Motwane, Neeraj Ghaywan, Abhishek Chaubey
5 Chetan Anand, K Asif, Sohrab Modi, V Shantaram, Ardeshir Irani, Himanshu Rai, Kidar Sharma, Lekh Tandon, Satyen Bose, Dulal Guha, Asit Sen, Phani Majumdar, Mohan Segal, Tarun Majumdar
? comic | Name a Hindi film comedian or comic actor | हिंदी फ़िल्मों का कोई कॉमेडियन बताओ | p
1 Johnny Lever, Govinda, Paresh Rawal, Kader Khan
2 Asrani, Shakti Kapoor, Rajpal Yadav, Sanjay Mishra, Boman Irani, Arshad Warsi
3 Mehmood, Jagdeep, Deven Verma, Paintal, Tinnu Anand, Satish Kaushik, Anupam Kher, Chunky Pandey, Riteish Deshmukh, Tusshar Kapoor, Aparshakti Khurana, Varun Sharma, Vijay Raaz
4 Mukri, Keshto Mukherjee, Agha, Johnny Walker, Om Prakash, Rajendra Nath, Birbal, Viju Khote, Yunus Parvez, Mushtaq Khan, Harish Patel, Razak Khan, Rakesh Bedi, Shekhar Suman
5 Polson, Tun Tun, Leela Mishra, Lalita Pawar, Guddi Maruti, Ravi Baswani, Jankidas, Dhumal, Sudhir, Manorama
? webseries | Name an Indian web series | भारत की कोई वेब सीरीज़ बताओ
1 Mirzapur, Sacred Games, Panchayat, Scam 1992
2 The Family Man, Kota Factory, Gullak, Paatal Lok, Asur, Delhi Crime, Made in Heaven, Permanent Roommates
3 Breathe, Aarya, Criminal Justice, Special Ops, The Railway Men, Farzi, Dahaad, Kohrra, Kaala Paani, Jubilee, Guns and Gulaabs, TVF Pitchers, Aspirants, Yeh Meri Family, Hostel Daze
4 Bekaaboo, Flames, ImMature, Engineering Girls, College Romance, Operation MBBS, Bhaukaal, Rangbaaz, Undekhi, Aashram, Mai, Aranyak, Suzhal, Vadhandhi, Sweet Kaaram Coffee, Ayali, Tamil Rockerz, Vilangu
5 Nirmal Pathak Ki Ghar Wapsi, Chutzpah, Sunflower, Hush Hush, Bandon Mein Tha Dum, Mumbai Diaries, The Gone Game, Decoupled, Mentalhood, Masaba Masaba, Little Things, Tripling, Humorously Yours, Baked, Cheesecake, What The Folks, Please Find Attached, Girls Hostel, Cubicles
? southstar | Name a famous South Indian film star | दक्षिण भारतीय फ़िल्मों का कोई मशहूर सितारा बताओ | p
1 Rajinikanth, Kamal Haasan, Allu Arjun, Prabhas
2 Vijay, Ajith Kumar=Ajith, Suriya, Mahesh Babu, Pawan Kalyan, Ram Charan, NTR Jr=Jr NTR, Mohanlal, Mammootty, Dhanush
3 Chiranjeevi, Nagarjuna, Venkatesh, Rana Daggubati, Vijay Deverakonda, Yash, Sudeep, Dulquer Salmaan, Fahadh Faasil, Prithviraj Sukumaran, Vikram, Sivakarthikeyan, Ravi Teja, Naga Chaitanya, Nani, Vijay Sethupathi, Silambarasan, Karthi
4 Sathyaraj, Sarathkumar, Prabhu, Jiiva, Raghava Lawrence, Vadivelu, Brahmanandam, Sunil, Ali, Jayaram, Dileep, Kunchacko Boban, Tovino Thomas, Nivin Pauly, Soubin Shahir, Basil Joseph
5 Rajendra Prasad, Naresh, Srikanth, Jagapathi Babu, Suman, Sai Kumar, Kota Srinivasa Rao, Tanikella Bharani, Sivaji Ganesan, MGR=MG Ramachandran, Gemini Ganesan, Nagesh, Sivakumar, Jaishankar, Ravichandran, Vishnuvardhan, Ambareesh, Rajkumar, Anant Nag, Shankar Nag
? hollywood | Name a Hollywood film popular in India | भारत में मशहूर कोई हॉलीवुड फ़िल्म बताओ
1 Titanic, Avatar, Avengers Endgame=Endgame, Spider-Man
2 Avengers Infinity War, Iron Man, The Lion King, Jurassic Park, Fast and Furious, Harry Potter, Batman, Joker
3 Inception, Interstellar, The Dark Knight, Deadpool, Black Panther, Transformers, Mission Impossible, Top Gun Maverick, Oppenheimer, Barbie
4 The Matrix=Matrix, Terminator, The Godfather=Godfather, Shawshank Redemption, Forrest Gump, Fight Club, Wolf of Wall Street, Django Unchained, Inglourious Basterds, Pulp Fiction
5 Schindler's List, Goodfellas, The Departed, Gladiator, Saving Private Ryan, The Prestige, Memento, Shutter Island, The Green Mile, The Silence of the Lambs, Cast Away, Pirates of the Caribbean, Star Wars, Rocky, Home Alone
? sportsfilm | Name an Indian film about a sport | खेल पर बनी कोई भारतीय फ़िल्म बताओ
1 Lagaan, Chak De India=Chak De, Dangal, MS Dhoni The Untold Story=MS Dhoni
2 83, Sultan, Bhaag Milkha Bhaag=BMB=Bhag Milkha Bhag, Mary Kom, Iqbal, Jersey, Soorma, Gold
3 Azhar, Shabaash Mithu, Saala Khadoos, Mukkabaaz, Dhan Dhana Dhan Goal, Chain Kulii Ki Main Kulii, Kaun Pravin Tambe, Paan Singh Tomar
4 Hip Hip Hurray, Saaheb, Speedy Singhs, Ta Ra Rum Pum, Budhia Singh, Lahore, Kanaa, Sarpatta Parambarai
5 Patiala House, Say Salaam India, Chennai 600028, Vennila Kabadi Kuzhu, Ethir Neechal, Jeeva
? song | Name a famous Hindi film song | हिंदी फ़िल्मों का कोई मशहूर गाना बताओ
1 Kal Ho Naa Ho, Chaiyya Chaiyya, Tujhe Dekha To, Lag Ja Gale
2 Kuch Kuch Hota Hai, Bole Chudiyan, Kajra Re, Munni Badnaam Hui, Sheila Ki Jawani, Gerua, Tum Hi Ho, Jai Ho
3 Chamma Chamma, Dola Re Dola, Pinga, Badtameez Dil, Ghagra, Senorita, Tera Ban Jaunga, Kesariya, Apna Bana Le, Chikni Chameli
4 Aane Wala Pal, Ek Ladki Ko Dekha, Pehla Nasha, Rimjhim Gire Sawan, Chura Liya Hai Tumne, Dum Maro Dum, Piya Tu Ab To Aaja, Mera Joota Hai Japani, Awara Hoon, Yeh Dosti, Kabhi Kabhie, Ajeeb Dastan Hai Yeh, Mehndi Laga Ke Rakhna, Zara Sa Jhoom Loon Main
5 Yeh Raaten Yeh Mausam, Abhi Na Jao Chhod Kar, Chaudhvin Ka Chand, Pyar Kiya To Darna Kya, Mohe Panghat Pe, Inhi Logon Ne, Babul Mora, Jab Deep Jale Aana, Ae Mere Humsafar, Dil Tadap Tadap Ke, Salaam-e-Ishq Meri Jaan, Aap Ki Ankhon Mein Kuch, Tere Mere Milan Ki Yeh Raina, Hawa Hawaii, Kate Nahin Kat Te, Chhod Do Aanchal, Ude Jab Jab Zulfein Teri, Aaja Piya Tohe Pyar Doon, O Mere Sona Re, Yeh Mera Dil
? hindifilm | Name a Hindi film | कोई हिंदी फ़िल्म बताओ
1 Sholay, Dilwale Dulhania Le Jayenge=DDLJ=Dilwale Dulhaniya Le Jayenge, 3 Idiots=Three Idiots, PK
2 Mughal-e-Azam, Mother India, Deewaar, Hum Aapke Hain Koun=HAHK, Kuch Kuch Hota Hai=KKHH=Kuch Kuch Hota Hain, Lagaan, Dangal, Bajrangi Bhaijaan, Andhadhun, Gully Boy
3 Anand, Shree 420, Guide, Awaara, Pyaasa, Madhumati, Sujata, Bandini, Sangam, Waqt, Aradhana, Zanjeer, Don, Mr India, Qayamat Se Qayamat Tak=QSQT=Qayamat Se Qayamat, Maine Pyar Kiya, Jo Jeeta Wohi Sikandar=JJWS=Jo Jeeta Wohi Sikander, Raja Hindustani, Dil To Pagal Hai=DTPH, Rangeela, Satya, Dil Chahta Hai=DCH, Swades, Rang De Basanti=RDB=Rang De Basanti, Taare Zameen Par=TZP=Tare Zameen Par, Gangs of Wasseypur, Queen, Barfi, Zindagi Na Milegi Dobara=ZNMD=Zindagi Na Milegi Dobara, Bhaag Milkha Bhaag=BMB=Bhag Milkha Bhag, Devdas, Black, Paa, Piku, Pink, Article 15, Raazi, Tumbbad, Badhaai Ho, Stree, Drishyam, Talvar
4 Aandhi, Mausam, Junoon, Kalyug, Sparsh, Arth, Jaane Bhi Do Yaaro, Chashme Buddoor, Mandi, Party, Salim Langde Pe Mat Ro, Mirch Masala, Tamas, Godhuli, Bhumika, Manthan, Ankur, Nishant, Mrigayaa, Suraj Ka Satvan Ghoda, Drohkaal, Bandit Queen, Is Raat Ki Subah Nahin, Shool, Zubeidaa, Maqbool, Omkara, Kaminey, Haider, Newton, Masaan, Court, Aligarh, Lipstick Under My Burkha, Trapped, Manto, Sonchiriya, Eeb Allay Ooo
5 Ek Doctor Ki Maut, Dharavi, Naseem, Sardari Begum, Mammo, Hazaaron Khwaishein Aisi, Chandni Bar, Zakhm

# khana | Food | खाना
? mithai | Name an Indian sweet | कोई भारतीय मिठाई बताओ
1 Gulab jamun=Gulab jamoon=Gulabjamun, Jalebi=Jilebi=Jilebee, , Rasgulla=Rosogolla=Rasagola=Rasgulla, Laddu=Ladoo=Motichoor laddu=Besan laddu=Boondi laddu=Laddu, Barfi=Burfi=Barfee
2 Kaju katli=Kaju barfi, Rasmalai, Kheer=Payasam, Gajar ka halwa=Gajar halwa, Halwa=Halva=Suji halwa=Sooji halwa=Moong dal halwa, Peda=Pedha, Soan papdi=Son papdi, Mysore pak
3 Kalakand, Sandesh=Sondesh, Imarti=Jangiri, Rabri=Rabdi, Ghevar, Modak, Malpua, Milk cake, Petha=Agra ka petha, Kulfi, Gujiya=Karanji, Puran poli, Balushahi=Badusha, Cham cham=Chum chum, Mishti doi, Shrikhand, Phirni=Firni
4 Rajbhog, Kala jamun, Shahi tukda, Basundi, Double ka meetha, Qubani ka meetha=Khubani ka meetha, Chhena poda=Chena poda, Pantua, Bebinca=Bebinka, Patishapta, Gajak, Chikki, Pinni, Seviyan=Sewai=Vermicelli kheer, Kaju roll=Kaju pista roll, Thekua, Anarsa, Langcha, Lavang latika, Adhirasam=Arisa=Ariselu, Mohanthal, Ghughra, Sohan halwa, Khaja, Boondi=Meethi boondi, Rewri=Revdi, Kheer kadam
5 Pootharekulu=Putharekulu, Daulat ki chaat=Nimish=Malaiyo, Singori=Singodi, Bal mithai, Sitabhog=Mihidana, Parwal ki mithai, Unniyappam=Neyyappam, Sarbhaja=Sarpuria, Jaynagarer moa=Joynagar moa, Dharwad peda, Kunda=Belgaum kunda, Ada pradhaman, Chhena gaja, Tilkut, Chandrakala, Obbattu=Holige, Khurma, Patoleo, Dodol, Shufta, Sutarfeni, Kharwas=Junnu, Rasabali, Zauq-e-shahi
? roti | Name an Indian bread | कोई भारतीय रोटी या ब्रेड बताओ
1 Roti=Chapati=Phulka=Chapathi=Chapatti, Naan=Butter naan=Garlic naan=Nan, Paratha=Parantha=Aloo paratha=Paratta
2 Puri=Poori=, Kulcha=Amritsari kulcha=Kulche, Bhatura=Bhature=Bhatoora, Rumali roti=Roomali roti=Rumali, Tandoori roti=Tandoori, Makki ki roti=Makke ki roti=Makki roti
3 Bajra roti=Bajre ki roti=Bhakri=Bhakhri, Thepla=Methi thepla, Missi roti, Jowar roti=Jowar bhakri=Jolada roti, Lachha paratha=Laccha paratha, Luchi, Pav=Pao, Malabar parotta=Parotta=Kerala parotta=Porotta, Ragi roti
4 Baati=Bati, Litti, Sheermal=Shirmal, Akki roti, Thalipeeth, Kachori=Radhaballabhi, Puran poli, Bakarkhani=Baqarkhani, Khamiri roti, Appam=Palappam
5 Khoba roti, Girda=Tchot=Lavasa, Kulthi roti, Pathiri, Siddu, Taftan=Taftoon, Tingmo, Khambir, Koki=Sindhi koki, Poee=Poi, Sanna, Babru, Mandige=Mande, Bafla, Dhebra, Rot, Khasta roti, Varqi paratha=Warqi paratha, Bhatooru
? dal | Name a dal, bean or other pulse eaten in India | भारत में खाई जाने वाली कोई दाल या दलहन बताओ
1 Moong dal=Moong=Mung=Green gram, Toor dal=Arhar dal=Arhar=Toor=Tur=Tuvar, Chana dal=Chana=Bengal gram, Masoor dal=Masoor=Red lentil=Lentil
2 Urad dal=Urad=Black gram=Kali dal, Rajma=Kidney bean=Kidney beans, Chole=Kabuli chana=Chickpea=Chickpeas=Chhole, Kala chana=Black chickpea
3 Lobia=Black eyed pea=Rongi=Chawli=Black eyed beans=Lobhiya, Soybean=Soya bean=Soya=Soyabean, Matar=Dried peas=Peas=Vatana=Matra=Mattar, Soya chunks=Soya nuggets=Meal maker, Rajma chitra=Rajma chitra, 
4 Moth dal=Moth=Matki=Moth bean=Mothi, Kulthi=Horse gram=Kulith=Kollu=Ulavalu=Gahat=Hurali, 
5 Val=Vaal=Field bean=Sem beans=Lablab=Avarekalu=Surti papdi, Khesari dal=Khesari=Lakh dal=Lakhori dal, Bhatt=Bhat ki dal=Black soybean=Bhatt ki dal, Navrangi dal=Rice bean, Pavta=Lilva, Broad bean=Bakla=Fava bean=Fava beans=Sem ki phali
? masala | Name a spice from an Indian kitchen | भारतीय रसोई का कोई मसाला बताओ
1 Haldi=Turmeric=Halad, Jeera=Cumin=Zeera=Jeeru, Mirch=Lal mirch=Red chilli=Chilli=Chili=Red chilli powder=Lal Mirch, Dhania=Coriander=Dhaniya=Kothmir, Garam masala=Garam masala powder
2 Elaichi=Cardamom=Green cardamom=Elaichi dana, Laung=Clove=Cloves=Lavang=Laving, Dalchini=Cinnamon=Dal chini, Kali mirch=Black pepper=Pepper=Kalimirch, Rai=Mustard seed=Mustard=Sarson=Sarso, Hing=Asafoetida=Heeng, Saunf=Fennel=Sauf
3 Tej patta=Bay leaf=Tejpatta=Tej Patta, Ajwain=Carom=Carom seeds=Ajma, Methi=Fenugreek=Methi dana=Methi seeds, Kasuri methi=Kasoori methi, Kesar=Saffron=Zafran=Keshar, Amchur=Amchoor=Dry mango powder=Aamchur, Jaiphal=Nutmeg, Kala jeera=Shahi jeera=Black cumin=, Chaat masala=Chat masala, Sonth=Dry ginger=Saunth=Sund
4 Javitri=Mace, Star anise=Chakri phool=Chakra phool, Kalonji=Nigella=Mangrail, Badi elaichi=Black cardamom=Moti elaichi, Khus khus=Poppy seeds=Poppy seed=Posto, Anardana, Til=Sesame, Kala namak=Black salt, Sambar masala=Sambar powder, Kalpasi=Dagad phool=Stone flower=Patthar ke phool, Imli=Tamarind, Kokum
5 Pipli=Long pepper=Pippali, Radhuni=Celery seed=Ajmod, Nagkesar=Cobra saffron, Ratanjot=Alkanet, Kebab chini=Kabab chini=Cubeb, Triphal=Sichuan pepper=Teppal=Timur, Marathi moggu=Kapok buds, Mulethi=Liquorice, Jakhya, Vetiver=Khas=Khus, Kachri, Kudampuli=Malabar tamarind, Gandhraini=Jambu, Goda masala, Panch phoron
? chaat | Name an Indian street snack | कोई भारतीय स्ट्रीट स्नैक या चाट बताओ
1 Pani puri=Golgappa=Gol gappa=Puchka=Phuchka=Panipuri=Gupchup, Samosa=Singara=Shingara, Vada pav=Wada pav, Pav bhaji
2 Bhel puri=Bhelpuri=Bhel, Aloo tikki=Tikki, Dahi puri, Sev puri, Papdi chaat=Papri chaat, Pakora=Bhajiya=Pakoda=Bhajji=Bhajia, Momos=Momo, Kachori=Kachauri, Chole bhature=Chhole bhature, Dahi bhalla=Dahi vada=Dahi bhalle, Jalebi, Dosa=Masala dosa, Idli=Idly
3 Misal pav=Misal, Dabeli, Kathi roll=Egg roll=Roll=Kati roll=Frankie, Jhalmuri=Jhal muri, Dhokla, Medu vada=Vada, Bread pakora, Raj kachori, Chowmein=Chow mein=Noodles, Aloo chaat, Bhutta=Corn=Roasted corn, Bun maska=Maska bun, Tokri chaat=Katori chaat=Basket chaat, Khandvi, Poha, Omelette=Bread omelette
4 Litti chokha=Litti, Batata vada=Aloo bonda=Bonda, Ragda pattice=Ragda pattis, Mirchi bajji=Mirchi vada=Mirchi bhajji, Punugulu, Kachori sabzi, Moong dal cheela=Cheela=Chilla, Ghugni, Ram laddu, Kanda bhaji=Onion pakoda, Paniyaram=Paddu=Kuzhi paniyaram=Appe, Bhakarwadi, Sundal, Sabudana vada, Bun kebab, Seekh kebab=Kebab=Kabab, Cutting chai, Keema pav, Telebhaja, Kulcha=Matar kulcha=Chole kulche, Fafda=Fafda jalebi
5 Kulle ki chaat=Kulle, Tamatar chaat=Tamatar ki chaat, Dahi gujiya, Bedmi puri=Bedmi aloo=Bedai, Mangode=Mangodi, Girmit, Kothu parotta=Kothu, Bhutte ka kees, Joshi vada=Garadu, Churmuri, Banana chaat, Masala puri, Aloo dum dahi vada=Dahibara aludum, Mutta bajji, Laphing=Laping, Palak patta chaat, Sel roti, Kothimbir vadi, Lukhmi, Mughlai paratha, Nadru monje, Shakarkandi=Shakarkandi chaat
? aam | Name a variety of mango | आम की कोई किस्म बताओ
1 Alphonso=Hapus=Alfonso, Dasheri=Dussehri=Dashehari, Langra
2 Kesar=Gir Kesar, Safeda=Banganapalli=Banganapalle=Benishan=Baingan phalli, Chaunsa=Chausa, Totapuri=Kili mooku
3 Himsagar=Khirsapati, Badami, Sindhuri=Sinduri, Neelam, Rajapuri, Fazli, Raspuri
4 Mallika, Amrapali, Malgova=Malgoa=Mulgoba, Imam Pasand=Himayat=Himam Pasand=Imampasand, Pairi=Payari, Bombay Green=Malda, Lalbagh=Lal bagh=Sundari, Gulab Khas, Zardalu=Jardalu, Mankurad, Suvarnarekha, Ratna, Husnara=Husnaara
5 Kohitur, Noorjahan=Nurjahan, Kishan Bhog=Krishna Bhog, Lakshman Bhog=Lakhan Bhog, Rataul, Pusa Arunima, Pusa Surya, Pusa Lalima, Arka Puneet, Arka Anmol, Rani Pasand, Moovandan, Vanraj, Chinna Rasalu=Rasalu=Pedda Rasalu, Sindhu, Appemidi, Fernandin, Ambika, Kalapadi=Kalapady, Bhavani Chaurasa, Jawahar, Dudhiya Malda=Digha Malda, Miyazaki, Bishwanath Chatterjee
? sabzi | Name a vegetable sold in an Indian sabzi mandi | सब्ज़ी मंडी में मिलने वाली कोई सब्ज़ी बताओ
1 Aloo=Potato=Alu, Pyaz=Onion=Pyaaz, Tamatar=Tomato, Gobi=Cauliflower=Phool gobi=Gobhi, Bhindi=Okra=Lady finger=Ladyfinger
2 Baingan=Brinjal=Eggplant, Palak=Spinach, Gajar=Carrot, Matar=Peas=Green peas, Patta gobi=Cabbage=Band gobi=Pattagobhi, Shimla mirch=Capsicum=Bell pepper, Lauki=Bottle gourd=Ghiya=Doodhi, Karela=Bitter gourd, Mooli=Radish, Kheera=Cucumber=Kakdi, Kaddu=Pumpkin
3 Tori=Turai=Ridge gourd=Turi=Torai, Methi=Fenugreek, Beans=French beans=Green beans, Arbi=Colocasia=Taro=Arvi, Lehsun=Garlic, Adrak=Ginger, Hari mirch=Green chilli, Chukandar=Beetroot=Beet, Shalgam=Turnip, Parwal=Pointed gourd=Potol, Tinda=Apple gourd, Sweet potato=Shakarkand=Shakarkandi, Mushroom=Khumb, Dhania=Coriander, Sarson ka saag=Sarson=Mustard greens, Broccoli, Corn=Bhutta=Makka
4 Drumstick=Sahjan=Moringa=Munga, Kathal=Jackfruit, Kundru=Ivy gourd=Tindora=Tendli, Jimikand=Yam=Suran=Elephant foot yam=Ole=Sooran, Bathua, Gwar phali=Cluster beans=Guar=Gawar, Kamal kakdi=Lotus root=Nadru=Lotus stem, Nenua=Sponge gourd=Gilki, Kachcha kela=Raw banana, Chaulai=Amaranth=Lal saag, Sem=Broad beans=Papdi, Snake gourd=Chichinda=Padwal, Knol khol=Kohlrabi=Ganth gobi, Hari pyaz=Spring onion=Green onion, Zucchini, Pudina=Mint, Lobia phali=Yardlong beans=Barbati, Lettuce=Salad patta, Chow chow=Chayote
5 Kakoda=Kantola=Spine gourd=Kankoda=Kakrol, Banana flower=Mocha=Kele ka phool, Banana stem=Thor=Vazhaithandu, Poi saag=Pui shaak=Malabar spinach=Poi, Ash gourd=Petha=Winter melon, Gongura=Ambadi, Phalsa, Kachnar, Sangri=Ker sangri, Lingri=Fiddlehead=Lingda, Guchhi=Morel, Kalmi saag=Water spinach, Bamboo shoot, Water chestnut=Singhara, Ratalu=Purple yam, Sorrel=Khatta palak=Chuka, Chana saag
? streetfood | Name an Indian street food | भारत का कोई स्ट्रीट फ़ूड बताओ
1 Pani puri=Gol gappa=Puchka=Pani ke batashe, Samosa, Vada pav, Chaat
2 Bhel puri=Bhel, Dahi puri, Sev puri, Aloo tikki, Pav bhaji, Kachori, Jalebi, Dosa
3 Momos=Momo, Chowmein=Chow mein, Egg roll, Kathi roll, Frankie, Chole bhature, Tikki, Pakora=Bhajji=Bhajiya, Idli, Dhokla, Misal pav, Litti chokha, Dabeli, Vada
4 Ragda pattice, Aloo chat=Aloo chaat, Papdi chaat, Corn bhel, Masala dosa, Uttapam, Poha, Jhal muri=Jhalmuri, Ghugni, Sattu paratha, Chilla, Khaman, Fafda, Gathiya, Patra, Bajji, Bonda, Punugulu, Mirchi bajji, Bread pakora, Samosa chaat
5 Kutchi dabeli, Dahi vada=Dahi bhalla, Raj kachori, Bhutte ka kees, Thukpa, Soya chaap, Chole kulche, Kulcha, Amritsari fish, Tunday kebab, Galouti kebab, Kulfi falooda, Rabri jalebi, Malai chaap, Ram ladoo, Kachori sabzi, Bedmi puri, Nagori halwa, Daulat ki chaat, Baati chokha, Chokha, Piyaji, Beguni, Telebhaja, Singara, Muri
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
1 Samosa, Bhujia=Aloo bhujia, Mixture=Namkeen mixture, Sev
2 Kachori, Pakora=Bhajji, Mathri, Chivda=Poha chivda, Murukku=Chakli, Papdi, Khakhra, Thepla
3 Dhokla, Khaman, Fafda, Gathiya, Kodubale, Shankarpara=Shankarpali, Nimki, Namak para, Mathiya, Chorafali, Khara biscuit, Banana chips
4 Boondi, Moong dal, Masala peanuts, Chana jor garam, Roasted chana, Puffed rice, Diet chivda, Sabudana vada, Sabudana khichdi, Papad, Appalam, Vadam, Vathal, Fryums, Kurkure, Bingo
5 Bhakarwadi, Kulkul=Kulkuls, Nevri=Karanji, Achappam, Kuzhalappam, Chekkalu, Janthikalu, Sakinalu, Sarva pindi, Garelu, Thattai, Ribbon pakoda, Omapodi, Kara sev, Butter murukku, Ragi chakli, Aloo lachha, Soya sticks
? ricedish | Name a rice dish from India | भारत का कोई चावल का व्यंजन बताओ
1 Biryani, Pulao=Pilaf, Fried rice, Khichdi
2 Jeera rice, Lemon rice, Curd rice, Rajma chawal, Dal chawal, Chole chawal, Veg pulao, Peas pulao=Matar pulao
3 Pongal=Ven pongal, Bisi bele bath, Sambar rice, Rasam rice, Tamarind rice=Puliyogare, Tomato rice, Coconut rice, Ghee rice, Bagara rice, Tehri, Yakhni pulao, Kashmiri pulao, Prawn pulao
4 Tahiri, Chana pulao, Kabuli pulao, Moti pulao, Zafrani pulao, Kesar pulao, Payasam, Puttu, Idiyappam
5 Kanji, Ganji, Pez, Panta bhat=Panta, Pakhal, Ambali, Aval=Avalakki=Poha, Chitranna, Mosaranna, Vangi bath
? breakfast | Name an Indian breakfast dish | भारत का कोई नाश्ता बताओ
1 Poha, Idli, Dosa, Aloo paratha=Paratha
2 Upma, Vada, Puri, Chole bhature, Puttu, Appam, Thepla, Dhokla, Uttapam
3 Misal pav, Sabudana khichdi, Pongal, Rava dosa, Set dosa, Neer dosa, Idiyappam, Khakhra, Handvo, Khaman, Luchi, Pesarattu
4 Puran poli, Nagori halwa, Bedmi puri, Piyaji, Beguni, Chirer pulao, Punugulu, Pathiri, Vattayappam, Adai, Ragi dosa
5 Kalappam, Kuzhi paniyaram, Nei appam, Ada, Kozhukattai, Pidi kozhukattai, Ela ada
? regionaldish | Name a famous Indian dish | भारत का कोई मशहूर व्यंजन बताओ
1 Butter chicken, Biryani, Dosa, Chole bhature
2 Paneer butter masala, Rogan josh, Dhokla, Rasgulla, Vada pav, Idli sambar, Tandoori chicken, Dal makhani, Palak paneer, Rajma chawal
3 Litti chokha, Misal pav, Chettinad chicken, Fish curry, Poha, Dhansak, Undhiyu, Khandvi, Thepla, Momos, Thukpa, Galouti kebab, Nihari, Haleem, Paya, Korma
4 Malabar parotta, Appam stew, Avial, Thoran, Meen moilee, Kori gassi, Bisi bele bath, Ragi mudde, Akki roti, Pandhra rassa, Kolhapuri mutton, Vindaloo, Xacuti, Sorpotel, Ambot tik, Patra ni macchi
5 Saoji mutton, Bhopali gosht korma, Jungli maas, Laal maas, Safed maas, Gatte ki sabzi, Ker sangri, Dal baati churma, Papad ki sabzi, Mirchi vada, Pyaaz kachori, Mawa kachori, Bhutte ki kees, Tabak maas
? mango | Name a variety of mango grown in India | भारत में उगाई जाने वाली आम की कोई किस्म बताओ
1 Alphonso=Hapus, Dasheri, Langra, Kesar
2 Totapuri, Banganapalli, Chausa, Safeda, Mallika, Neelam
3 Raspuri, Badami, Pairi, Himsagar, Fazli, Gulabkhas, Amrapali, Ratna
4 Bombay Green, Kishen Bhog, Mankurad, Mulgoba, Vanraj, Zardalu, Baramasi, Sindhu
5 Alampur Baneshan, Cherukurasam, Jehangir, Sunderja, Rataul, Husnara
? veg | Name a vegetable used in Indian cooking | भारतीय खाने में इस्तेमाल होने वाली कोई सब्ज़ी बताओ
1 Potato=Aloo, Onion=Pyaz, Tomato=Tamatar, Cauliflower=Gobhi
2 Brinjal=Baingan, Okra=Bhindi, Spinach=Palak, Cabbage=Patta gobhi, Carrot=Gajar, Peas=Matar
3 Bottle gourd=Lauki, Bitter gourd=Karela, Ridge gourd=Turai, Pumpkin=Kaddu, Radish=Mooli, Fenugreek leaves=Methi, Drumstick=Sahjan, Snake gourd=Chichinda, Ivy gourd=Tindora, Pointed gourd=Parwal, Cucumber=Kheera, Beetroot=Chukandar
4 Colocasia=Arbi, Yam=Suran=Jimikand, Sweet potato=Shakarkandi, Broad beans=Sem, Cluster beans=Gavar, French beans, Cowpea=Lobia, Turnip=Shalgam, Knol khol=Ganth gobhi, Spring onion=Hara pyaz, Capsicum=Shimla mirch, Green chilli=Hari mirch, Amaranth=Chaulai, Mustard greens=Sarson ka saag, Bathua, Purslane=Kulfa
5 Chow chow=Chayote, Banana flower=Kele ka phool, Banana stem=Kele ka tana, Lotus stem=Kamal kakdi, Water chestnut=Singhara, Bamboo shoot=Bans, Spine gourd=Kantola, Ash gourd=Petha, Elephant foot yam=Zimikand, Colocasia leaves=Arbi ke patte
? festivalfood | Name a food made for an Indian festival | भारतीय त्योहार पर बनने वाला कोई खाना बताओ
1 Modak, Gujiya=Karanji, Kheer=Payasam, Laddu
2 Sewaiyan=Seviyan, Thekua, Pitha, Malpua, Puran poli, Chikki
3 Ariselu=Adhirasam, Anarsa, Nevri, Kulkul, Patishapta, Payesh, Naru, Chakkara pongal, Kozhukattai, Ada
4 Holige=Obbattu, Til laddoo, Ellu unda, Rava laddu, Shankarpali, Chiroti, Kajjikayalu, Karchikai, Dink laddu, Methi laddu, Gond laddu
5 Gulgule, Pua, Khaja, Arisa pitha, Enduri pitha, Manda pitha, Chakuli pitha, Bhapa pitha, Chitoi pitha, Ela ada
? southindian | Name a South Indian dish | दक्षिण भारतीय व्यंजन बताओ
1 Idli, Dosa, Sambar, Vada
2 Rasam, Uttapam, Appam, Puttu, Upma, Pongal, Curd rice, Lemon rice
3 Avial, Thoran, Kootu, Bisi bele bath, Ragi mudde, Akki roti, Idiyappam, Neer dosa, Set dosa, Rava dosa, Masala dosa, Pesarattu, Punugulu, Chicken 65, Chettinad chicken, Meen moilee
4 Kerala parotta=Parotta, Kori gassi, Pandi curry, Kadambuttu, Olan, Kaalan, Erissery, Pachadi, Mor kuzhambu, Vathal kuzhambu, Kara kuzhambu, Ennai kathirikai, Paruppu usili, Mysore masala dosa
5 Uppuma, Fish moilee, Kerala fish curry, Idli fry, Dosa podi, Ghee podi idli, Malabar biryani, Thalassery biryani, Ambur biryani, Dindigul biryani
? meat | Name a famous Indian meat dish | भारत का कोई मशहूर मांस का व्यंजन बताओ
1 Butter chicken, Chicken biryani, Tandoori chicken, Mutton curry
2 Chicken tikka, Chicken 65, Rogan josh, Nihari, Haleem, Seekh kebab, Fish fry, Prawn curry
3 Laal maas, Kolhapuri mutton, Chettinad chicken, Chicken korma, Mutton korma, Vindaloo, Xacuti, Sorpotel, Dhansak, Galouti kebab, Tunday kebab, Pathar ka gosht, Machher jhol, Shorshe ilish, Chingri malai curry
4 Tabak maas, Safed maas, Jungli maas, Saoji mutton, Bhopali korma, Yakhni, Pasanda, Nargisi kofta, Kakori kebab, Boti kebab, Reshmi kebab, Malai tikka, Afghani chicken
5 Champaran mutton, Mutton sukka, Bangda fry, Bombil fry, Surmai fry, Prawn balchao, Ambot tik, Chicken cafreal, Coorg pandi curry, Kerala beef fry, Beef ularthiyathu

# jagah | Places | जगहें
? state | Name a state of India | भारत का कोई राज्य बताओ
1 Maharashtra=MH=Maharasthra, Uttar Pradesh=UP=Uttar Pardesh=Utter Pradesh, Rajasthan=Rajsthan=Rajastan, Gujarat=Gujrat, Punjab=Panjab
2 Bihar=Behar, Tamil Nadu=TN=Tamilnadu=Tamilnad, Karnataka=Karnatak=Karnataka State, Kerala=Kerela, West Bengal=Bengal=Paschim Bangal=WB=West Bangal, Madhya Pradesh=MP, Goa, Haryana=Hariyana
3 Himachal Pradesh=Himachal=HP=Himachal Pardesh, Andhra Pradesh=Andhra=AP, Telangana=Telengana=Telangana State=TG, Assam=Asom=Axom, Uttarakhand=Uttaranchal=UK, Odisha=Orissa=Orissa State, Jharkhand=Jharkand, Chhattisgarh=Chattisgarh=CG=Chhatisgarh
4 Sikkim=Sikim, Arunachal Pradesh=Arunachal=AR, Nagaland=Naga Land, Meghalaya=Megalaya, Manipur=Manipur State
5 Tripura=Tripura State, Mizoram=Mizoram State
? nadi | Name a river that flows in India | भारत में बहने वाली कोई नदी बताओ
1 Ganga=Ganges, Yamuna=Jamuna, Narmada, Godavari
2 Brahmaputra, Krishna, Kaveri=Cauvery, Saraswati, Sutlej=Satluj, Beas=Vyas, Ravi, Indus=Sindhu, Chenab, Jhelum, Tapi=Tapti, Mahanadi
3 Chambal, Gomti, Kosi, Sabarmati, Son=Sone, Ghaghara=Saryu=Sarayu, Gandak, Tungabhadra, Betwa, Alaknanda, Bhagirathi, Hooghly=Hugli, Mandovi, Teesta
4 Periyar, Musi, Bhima, Damodar, Luni, Mahi, Shipra=Kshipra, Mandakini, Pennar=Penna, Ken, Zanskar, Lohit, Wainganga, Indravati, Subarnarekha, Banas, Zuari, Vaigai, Pamba=Pampa, Bharathappuzha=Nila, Ramganga, Mithi, Mula=Mutha, Barak, Sabari, Netravati, Tawi, Falgu=Phalgu
5 Dibang, Subansiri, Manas, Umngot=Dawki, Shyok, Nubra, Rapti, Koyna, Hemavati, Kabini, Sharavati=Sharavathi, Manjira=Manjara, Pranhita, Wardha, Brahmani, Baitarani, Rushikulya, Vamsadhara, Nagavali, Palar, Thamirabarani, Bhavani, Noyyal, Kali=Sharda, Tons, Pindar, Dhauliganga, Parvati, Sindh, Hindon, Machchhu, Shetrunji, Mayurakshi, Ajay, Torsa, Jaldhaka, Kopili, Dhansiri, Gumti, Kalindi, Karmanasa, Rihand, Hasdeo, Shivnath, Kundalika, Chaliyar, Vashishti, Ulhas, Girna, Purna, Dudhganga, Panchganga
? unesco | Name a UNESCO World Heritage Site in India | भारत की कोई यूनेस्को विश्व धरोहर बताओ
1 Taj Mahal, Red Fort=Lal Qila, Qutb Minar=Qutub Minar
2 Ajanta Caves=Ajanta, Ellora Caves=Ellora, Hampi, Agra Fort, Konark Sun Temple=Konark=Sun Temple=Konark Temple, Khajuraho, Humayun's Tomb=Humayun ka Maqbara, Kaziranga National Park=Kaziranga, Sundarbans=Sunderbans
3 Fatehpur Sikri, Jaipur=Pink City, Sanchi=Sanchi Stupa, Elephanta Caves=Elephanta, Rani ki Vav, Jantar Mantar, Chhatrapati Shivaji Terminus=CST=CSMT=Victoria Terminus, Nalanda=Nalanda Mahavihara, Mahabodhi Temple=Bodh Gaya=Bodhgaya, Mahabalipuram=Mamallapuram=Shore Temple, Western Ghats, Darjeeling Himalayan Railway=Mountain Railways of India=Toy train=Kalka Shimla Railway=Nilgiri Mountain Railway=Darjeeling Railway, Sarnath
4 Great Living Chola Temples=Brihadeeswara Temple=Chola Temples=Brihadisvara=Thanjavur, Hill Forts of Rajasthan=Chittorgarh=Kumbhalgarh=Amber Fort=Amer Fort=Jaisalmer Fort=Ranthambore Fort=Gagron, Santiniketan=Shantiniketan, Dholavira, Ahmedabad=Historic City of Ahmedabad, Churches of Goa=Basilica of Bom Jesus=Churches and Convents of Goa=Old Goa, Nanda Devi and Valley of Flowers=Valley of Flowers=Nanda Devi, Bhimbetka, Maratha Military Landscapes=Raigad=Shivneri=Pratapgad=Sindhudurg=Gingee=Panhala=Maratha Forts, Keoladeo National Park=Bharatpur=Keoladeo, Great Himalayan National Park, Pattadakal
5 Manas Wildlife Sanctuary=Manas, Champaner-Pavagadh=Champaner=Pavagadh, Khangchendzonga National Park=Kanchenjunga=Khangchendzonga, Ramappa Temple=Kakatiya Rudreshwara Temple=Kakatiya Rudreshwara, Hoysala Temples=Belur=Halebidu=Somanathapura=Sacred Ensembles of the Hoysalas=Hoysala, Moidams=Charaideo=Charaideo Moidams, Capitol Complex Chandigarh=Chandigarh=Le Corbusier=Capitol Complex, Victorian Gothic and Art Deco Ensembles of Mumbai=Marine Drive=Art Deco Mumbai=Oval Maidan
? jungle | Name a national park in India | भारत का कोई नेशनल पार्क बताओ
1 Jim Corbett=Corbett, Kaziranga, Gir=Sasan Gir, Ranthambore=Ranthambhore
2 Sundarbans=Sunderbans, Kanha, Bandhavgarh, Tadoba, Bandipur, Kuno
3 Pench, Periyar=Thekkady, Nagarhole=Nagarahole=Rajiv Gandhi National Park, Panna, Rajaji, Sariska, Dudhwa, Sanjay Gandhi National Park=Borivali=SGNP=Sanjay Gandhi, Keoladeo=Bharatpur, Manas, Bannerghatta, Hemis, Great Himalayan
4 Satpura, Silent Valley, Mudumalai, Simlipal, Valley of Flowers, Nanda Devi, Eravikulam, Dachigam, Betla, Mukundra Hills=Darrah, Navegaon, Desert National Park, Guindy, Gorumara, Jaldapara, Namdapha, Khangchendzonga=Kanchenjunga, Gangotri, Valmiki, Blackbuck=Velavadar, Marine National Park=Gulf of Kutch, Nameri, Orang, Bhitarkanika, Pin Valley, Indravati
5 Keibul Lamjao=Loktak, Dibru-Saikhowa=Dibru Saikhowa, Mouling, Balphakram, Nokrek, Ntangki=Intanki, Murlen, Phawngpui=Blue Mountain, Kishtwar, Salim Ali, Neora Valley, Singalila, Buxa, Madhav, Van Vihar, Kanger Valley=Kanger Ghati, Guru Ghasidas, Mrugavani, Mahavir Harina Vanasthali, Kasu Brahmananda Reddy=KBR=KBR Park, Papikonda, Sri Venkateswara, Anamudi Shola, Mathikettan Shola, Pampadum Shola, Kudremukh, Anshi=Kali, Chandoli, Gugamal=Melghat, Vansda=Bansda, Govind Pashu Vihar=Govind, Inderkilla, Khirganga, Simbalbara, Sultanpur, Kalesar, Mollem=Bhagwan Mahavir, Campbell Bay, Galathea, Mount Harriet, Rani Jhansi Marine, Clouded Leopard, Raimona, Dehing Patkai, Mukurthi, City Forest=Salim Ali Srinagar, Kazinag, Sirohi, Fossil=Mandla Plant Fossils=Ghughua
? hill | Name a hill station in India | भारत का कोई हिल स्टेशन बताओ
1 Shimla=Simla, Manali, Nainital, Mussoorie, Darjeeling, Ooty=Udhagamandalam
2 Munnar, Kodaikanal, Mahabaleshwar, Lonavala=Lonavla, Coorg=Kodagu=Madikeri, Mount Abu=Abu, Dalhousie, Gulmarg, Gangtok, Shillong, Srinagar, Dharamshala=McLeod Ganj=Dharamsala=Mcleodganj
3 Kasauli, Matheran, Panchgani, Lansdowne, Ranikhet, Pahalgam, Leh, Auli, Almora, Wayanad, Khandala, Pachmarhi, Kasol, Araku Valley=Araku, Coonoor, Saputara, Yercaud, Mukteshwar, Kausani, Kullu, Sonamarg=Sonmarg, Tawang, Bhimtal
4 Chail, Kalimpong, Kurseong, Chakrata, Bir=Bir Billing, Chopta, Dhanaulti, Chikmagalur=Chikkamagaluru, Horsley Hills, Lambasingi, Vagamon, Khajjiar, Pelling, Lachung, Cherrapunji=Sohra, Ziro, Yelagiri, Valparai, Patnitop, Narkanda, Kufri, Netarhat, Pithoragarh, Munsiyari, Kotagiri, Bhandardara, Igatpuri, Ponmudi, Solan, Binsar, Nandi Hills, Kemmanagundi, Lavasa, Ramgarh, Palampur
5 Amboli, Toranmal, Chikhaldara, Mechuka, Haflong, Jampui Hills=Jampui, Daringbadi, Mainpat, Ananthagiri=Ananthagiri Hills, Kolli Hills, Malshej Ghat, Morni Hills=Morni, Chaukori, Kanatal, Lava=Lolegaon, Mirik, Sandakphu, Abbott Mount, Bomdila, Dirang, Mawsynram, Champhai, Barog, Sarahan, Kalpa, Tirthan Valley=Tirthan, Sirumalai, Peermade, Agumbe, Lachen, Ravangla, Panhala, Wilson Hills, Ukhrul, Shoghi, Meghamalai, Don Hill, Devikulam
? kila | Name a fort in India | भारत का कोई किला बताओ
1 Red Fort=Lal Qila=Lal Kila, Agra Fort=Agra ka kila, Amber Fort=Amer Fort=Amer, Raigad
2 Golconda=Golkonda, Chittorgarh=Chittor, Mehrangarh=Jodhpur Fort, Jaisalmer Fort=Sonar Qila=Jaisalmer, Kumbhalgarh, Gwalior Fort=Gwalior, Jaigarh, Nahargarh, Pratapgad=Pratapgarh, Sinhagad=Sinhgad=Kondhana, Shivneri
3 Purana Qila=Old Fort, Jhansi Fort=Jhansi, Ranthambore Fort=Ranthambore, Panhala, Janjira=Murud Janjira, Aguada=Fort Aguada, Daulatabad=Devagiri=Deogiri, Tughlaqabad=Tughlakabad, Sindhudurg, Rajgad, Junagarh=Bikaner Fort, Torna, Lohagad, Fort St George=St George Fort, Fort William, Lohagarh=Bharatpur Fort
4 Chapora=Chapora Fort, Vijaydurg, Bekal=Bekal Fort, Purandar, Vellore Fort=Vellore, Warangal Fort=Warangal, Allahabad Fort=Prayagraj Fort, Bidar Fort=Bidar, Gingee=Gingee Fort=Senji, Kangra Fort=Kangra, Chunar=Chunar Fort, Bhangarh, Srirangapatna=Srirangapatnam, Kalinjar, Rohtasgarh=Rohtas, Neemrana, Taragarh, Uparkot, Bellary Fort=Bellary=Ballari, Chitradurga, Reis Magos, Harishchandragad, Visapur, Salimgarh, Siri=Siri Fort, Diu Fort=Diu, Mandu, Orchha Fort=Orchha, Suvarnadurg, Vasai Fort=Bassein Fort=Vasai, Asirgarh, Bhuikot
5 Gagron, Ahmednagar Fort=Ahmednagar, Raisen Fort=Raisen, Palakkad Fort=Palakkad, Bahu Fort=Bahu, Hari Parbat, Zorawar=Zorawar Fort, Qila Mubarak=Bathinda Fort, Gobindgarh, Achalgarh, Khimsar, Naldurg, Salher, Mulher, Kolaba=Kulaba, Khanderi=Underi, Dhodap, Tikona, Korigad, Rajmachi, Raichur Fort=Raichur, Gulbarga Fort=Kalaburagi Fort=Gulbarga, Basavakalyan, Belgaum Fort=Belagavi Fort, Kondapalli, Chandragiri, Gandikota, Udayagiri, Bhongir=Bhuvanagiri, Dindigul Fort=Dindigul, Namakkal Fort=Namakkal, Tranquebar=Dansborg=Fort Dansborg, Barabati Fort=Barabati, Talatal Ghar, Garh Kundar, Madan Mahal, Feroz Shah Kotla=Firoz Shah Kotla, Cabo de Rama, Tiracol=Terekhol, Gawilghur=Gavilgad, Narnala, Lakhpat, Bhujia, Munger Fort=Munger
? rajdhani | Name the capital of an Indian state | भारत के किसी राज्य की राजधानी बताओ
1 Mumbai=Bombay=Bomby, Kolkata=Calcutta=Cal, Bengaluru=Bangalore=Banglore, Chennai=Madras, Jaipur, Lucknow
2 Hyderabad, Chandigarh, Bhopal, Patna, Gandhinagar, Shimla=Simla
3 Bhubaneswar=Bhubaneshwar, Ranchi, Raipur, Dehradun, Thiruvananthapuram=Trivandrum, Panaji=Panjim, Nagpur, Dispur=Guwahati
4 Gangtok, Shillong, Amaravati=Amravati, Imphal, Dharamshala=Dharamsala, Srinagar, Jammu
5 Kohima, Agartala, Aizawl, Itanagar, Gairsain=Bhararisain
? city | Name a famous city in India | भारत का कोई मशहूर शहर बताओ
1 Mumbai=Bombay, Delhi, Bengaluru=Bangalore, Kolkata=Calcutta
2 Chennai=Madras, Hyderabad, Pune, Jaipur, Ahmedabad, Lucknow
3 Surat, Kanpur, Nagpur, Indore, Bhopal, Patna, Varanasi=Banaras=Kashi, Agra, Nashik, Vadodara=Baroda, Coimbatore, Kochi=Cochin, Chandigarh, Amritsar, Visakhapatnam=Vizag
4 Dehradun, Shimla, Guwahati, Bhubaneswar, Thiruvananthapuram=Trivandrum, Mysuru=Mysore, Madurai, Jodhpur, Udaipur, Kota, Raipur, Ranchi, Jamshedpur, Prayagraj=Allahabad, Meerut, Ghaziabad, Noida, Gurugram=Gurgaon, Faridabad, Thane, Rajkot, Aurangabad, Vijayawada, Hubballi, Mangaluru=Mangalore, Kozhikode=Calicut, Tiruchirappalli=Trichy, Tirupati, Puducherry=Pondicherry, Imphal, Shillong, Aizawl, Gangtok, Agartala, Kohima, Panaji, Siliguri, Asansol, Dhanbad, Gwalior, Jabalpur, Ujjain, Ajmer, Bikaner, Aligarh, Bareilly, Gorakhpur, Jhansi, Mathura, Amravati, Kolhapur, Belagavi=Belgaum, Shivamogga, Udupi, Kannur, Kollam, Alappuzha=Alleppey, Kottayam, Palakkad, Salem, Warangal, Solapur
5 Rampur, Muzaffarnagar, Saharanpur, Firozabad, Moradabad, Akola, Jalgaon, Nanded, Sangli, Satara, Davangere, Ballari=Bellary, Tumakuru, Thrissur, Kumbakonam, Thanjavur, Erode, Vellore, Kanchipuram, Nagercoil, Tuticorin, Cuddalore, Kurnool, Nellore, Guntur, Rajahmundry, Kakinada, Karimnagar, Nizamabad, Khammam, Bilaspur, Korba, Bhilai, Durg, Rourkela, Sambalpur, Berhampur, Cuttack, Puri, Hazaribagh, Deoghar, Muzaffarpur, Gaya, Bhagalpur, Darbhanga, Purnia, Arrah, Katihar, Hapur, Bulandshahr, Etawah, Kannauj, Faizabad, Sultanpur, Ballia, Azamgarh, Basti, Deoria, Mirzapur, Bhadohi, Rae Bareli, Sitapur, Hardoi, Unnao, Bahraich, Lakhimpur, Pilibhit, Shahjahanpur, Budaun, Etah, Mainpuri, Hathras, Kasganj
? monument | Name a famous monument in India | भारत का कोई मशहूर स्मारक बताओ
1 Taj Mahal, Qutub Minar, India Gate, Gateway of India
2 Red Fort=Lal Qila, Hawa Mahal, Charminar, Victoria Memorial, Mysore Palace, Hampi, Ajanta Caves, Ellora Caves, Sanchi Stupa
3 Konark Sun Temple, Khajuraho, Mahabalipuram, Amber Fort=Amer Fort, Jaisalmer Fort, Chittorgarh Fort, Golconda Fort, Fatehpur Sikri, Humayun's Tomb, Lotus Temple, Akshardham, Chhatrapati Shivaji Terminus=CST, Howrah Bridge
4 Bibi Ka Maqbara, Safdarjung Tomb, Jantar Mantar, Rani ki Vav, Dholavira, Bhimbetka, Elephanta Caves, Karla Caves, Pattadakal, Badami Caves, Aihole, Belur, Halebidu, Modhera Sun Temple, Lakshmi Vilas Palace, City Palace Udaipur, Umaid Bhawan, Junagarh Fort, Mehrangarh, Kumbhalgarh, Ranthambore Fort, Mandu, Orchha, Gwalior Fort, Datia Palace, Sher Shah Suri Tomb
5 Chausath Yogini Temple, Kalinjar Fort, Asirgarh Fort, Ahilya Fort, Dhar Fort, Raisen Fort, Chanderi
? temple | Name a famous temple in India | भारत का कोई मशहूर मंदिर बताओ
1 Tirupati Balaji=Tirumala, Kashi Vishwanath, Vaishno Devi, Somnath
2 Kedarnath, Badrinath, Jagannath Puri=Puri Jagannath, Golden Temple=Harmandir Sahib, Meenakshi Temple, Siddhivinayak, Shirdi Sai Baba=Shirdi, Sabarimala
3 Amarnath, Ramanathaswamy=Rameshwaram, Brihadeeswarar Temple=Thanjavur Big Temple, Lingaraj, Dwarkadhish, Kamakhya, Kalighat, Dakshineswar, Palani, Guruvayur, Padmanabhaswamy, Kollur Mookambika, Udupi Krishna, Dharmasthala, Sringeri, Kanchi Kamakshi, Chidambaram Natarajan, Srirangam Ranganathaswamy, Tiruvannamalai Arunachaleswarar
4 Vitthal Pandharpur, Shani Shingnapur, Tuljapur Bhavani, Mahalaxmi Kolhapur, Trimbakeshwar, Bhimashankar, Grishneshwar, Aundha Nagnath, Parli Vaijnath, Mahakaleshwar Ujjain, Omkareshwar, Tungnath, Rudranath, Kalpeshwar, Madhyamaheshwar, Yamunotri, Gangotri, Hemkund Sahib, Manikaran, Jwalaji, Chintpurni, Naina Devi, Chamunda Devi, Baglamukhi
5 Bodh Gaya=Mahabodhi, Sarnath, Kushinagar, Sravasti, Rumtek, Tawang Monastery, Pemayangtse, Lingdum, Ralang, Phodong, Ranka, Enchey, Ghoom, Bhutia Busty, Thiksey, Hemis, Shey, Lamayuru, Alchi, Likir, Spituk, Sankar, Diskit
? beach | Name a beach in India | भारत का कोई समुद्र तट बताओ
1 Baga, Calangute, Marina Beach=Marina, Juhu Beach=Juhu
2 Anjuna, Palolem, Varkala, Kovalam, Radhanagar, Puri Beach
3 Digha, Mandarmani, Tarkarli, Ganpatipule, Alibaug, Diu, Om Beach, Paradise Beach, Rishikonda, Kanyakumari, Mahabalipuram Beach
4 Kashid, Harihareshwar, Guhagar, Malvan, Vengurla, Devgad, Marari, Cherai, Bekal, Kappad, Muzhappilangad, Murud
5 Chandipur, Chandrabhaga, Gopalpur, Bakkhali, Shankarpur, Tajpur, Mandvi, Shivrajpur, Chorwad, Tithal, Dandi, Marve, Gorai, Manori, Aksa, Madh, Kelwa, Bordi, Dahanu, Umbergaon, Bhatye
? airport | Name an Indian city with an international airport | भारत का कोई शहर बताओ जहाँ इंटरनेशनल एयरपोर्ट है
1 Delhi=Indira Gandhi International=IGI, Mumbai=Chhatrapati Shivaji Maharaj International, Bengaluru=Kempegowda International, Hyderabad=Rajiv Gandhi International
2 Chennai, Kolkata, Kochi=Cochin International, Ahmedabad=Sardar Vallabhbhai Patel, Goa=Dabolim, Thiruvananthapuram=Trivandrum, Guwahati=Lokpriya Gopinath Bordoloi, Jaipur, Lucknow, Pune
3 Amritsar=Sri Guru Ram Dass Jee, Chandigarh, Varanasi=Lal Bahadur Shastri, Bhubaneswar=Biju Patnaik, Coimbatore, Madurai, Tiruchirappalli, Nagpur=Dr Babasaheb Ambedkar, Indore=Devi Ahilya Bai Holkar, Bhopal=Raja Bhoj, Patna=Jay Prakash Narayan, Ranchi=Birsa Munda, Raipur=Swami Vivekananda, Srinagar=Sheikh ul-Alam, Leh=Kushok Bakula Rimpochee, Imphal, Agartala, Dibrugarh, Silchar, Bagdogra
4 Mangaluru, Kozhikode=Karipur, Kannur, Vijayawada=Gannavaram, Visakhapatnam, Tirupati, Rajahmundry, Hubballi, Belagavi, Mysuru, Aurangabad, Nanded, Kolhapur, Shirdi, Nashik=Ozar, Jalgaon, Surat, Vadodara, Rajkot, Bhavnagar, Jamnagar, Porbandar, Keshod, Bhuj, Dehradun=Jolly Grant, Shimla=Jubbarhatti, Kullu=Bhuntar, Kangra=Gaggal, Pantnagar, Adampur, Halwara, Bathinda, Ludhiana=Sahnewal, Pathankot, Jammu, Gaya, Deoghar, Jharsuguda, Rourkela
5 Kurnool, Kadapa, Puttaparthi, Salem, Neyveli, Thoothukudi, Pondicherry, Karaikal, Thanjavur, Vellore, Hosur, Shivamogga, Vidyanagar, Toranagallu, Sindhudurg, Ratnagiri, Latur, Osmanabad
? hillstation | Name a hill station in India | भारत का कोई हिल स्टेशन बताओ
1 Shimla, Manali, Darjeeling, Ooty=Udhagamandalam
2 Mussoorie, Nainital, Munnar, Kodaikanal, Mount Abu, Mahabaleshwar, Lonavala, Coorg=Madikeri
3 Dalhousie, Dharamshala, Kasol, Tawang, Shillong, Gangtok, Kalimpong, Mirik, Chail, Kufri, Solan, Kasauli, Ranikhet, Almora, Binsar, Mukteshwar, Lansdowne, Chakrata, Auli, Chopta
4 Pahalgam, Gulmarg, Sonamarg, Yusmarg, Doodhpathri, Patnitop, Bhaderwah, Khajjiar, Jibhi, Tirthan, Sangla, Chitkul, Kalpa, Nako, Kaza, Ziro, Bomdila, Dirang, Pelling, Lachung, Lachen, Ravangla, Yuksom, Kurseong, Lava, Loleygaon, Dhanaulti, Sattal, Bhimtal, Naukuchiatal, Ramgarh, Pangot, Bhowali, Kausani, Munsiyari, Chaukori, Bageshwar, Pithoragarh
5 Yercaud, Kolli Hills, Yelagiri, Valparai, Coonoor, Kotagiri, Vythiri, Amboli, Panhala, Matheran, Igatpuri, Bhandardara, Wilson Hills, Saputara, Jawhar, Chikmagalur, Sakleshpur, Kemmanagudi, Kudremukh, Agumbe, Dandeli, Amarkantak, Pachmarhi, Mainpat, Netarhat, Daringbadi, Araku, Lambasingi, Horsley Hills, Nandi Hills, Wayanad, Idukki, Vagamon, Thekkady, Peermade, Ponmudi

# itihas | History and epics | इतिहास और पुराण
? mahabharat | Name a character from the Mahabharata | महाभारत का कोई पात्र बताओ
1 Arjun=Arjuna, Krishna=Shri Krishna, Karna=Karn, Draupadi=Panchali, Duryodhan=Duryodhana, Bhim=Bheem=Bhima
2 Yudhishthir=Yudhisthira=Dharmaraj, Bhishma=Bhishma Pitamah=Devavrata, Shakuni, Dronacharya=Drona=Dron, Nakul=Nakula, Sahadev=Sahadeva, Abhimanyu, Kunti=Pritha, Dhritarashtra, Gandhari, Dushasan=Dushasana
3 Ashwatthama, Eklavya=Ekalavya, Ghatotkacha=Ghatotkach, Vidur=Vidura, Pandu, Sanjay=Sanjaya, Shikhandi, Subhadra, Balram=Balarama, Jayadratha=Jaydrath, Kripacharya=Kripa, Drupad=Drupada, Ved Vyas=Vyasa=Vyas, Madri, Amba, Radha
4 Hidimba=Hidimbi, Shantanu, Satyavati, Ganga, Dhrishtadyumna=Drishtadyumna, Barbarik=Khatu Shyam, Uttara, Virat=Virata, Kichak=Keechaka, Parikshit, Shishupal=Shishupala, Jarasandh=Jarasandha, Vikarna, Ambika, Ambalika, Shalya, Satyaki, Parashuram=Parashurama, Kansa=Kans, Devaki, Vasudev=Vasudeva, Iravan=Aravan, Ulupi, Chitrangada, Adhirath=Adhiratha
5 Yuyutsu, Babruvahana=Babhruvahana, Vrishasena, Vrishaketu, Bhurishravas=Bhurishrava, Kritavarma, Bhagadatta, Dushala, Chitrasena, Vichitravirya, Lakshmana Kumara=Lakshman Kumar, Janamejaya, Bakasura=Bakasur, Devayani, Yayati, Uttamaujas, Yudhamanyu, Susharma, Prativindhya, Sudakshina, Purochana, Lopamudra, Shakuntala, Bharat=Bharata, Takshaka=Takshak, Chekitana, Alambusha, Sudeshna, Bhanumati, Rukmini, Sudhanva, Dhaumya, Kirmira
? ramayan | Name a character from the Ramayana | रामायण का कोई पात्र बताओ
1 Ram=Rama=Shri Ram, Sita=Seeta=Janaki, Hanuman=Bajrangbali, Ravan=Ravana, Lakshman=Laxman=Lakshmana
2 Bharat=Bharata, Dasharath=Dashrath=Dasharatha, Kumbhakarna=Kumbhkaran, Meghnad=Indrajit=Meghnath, Vibhishan=Vibhishana, Kaikeyi=Kaikai, Kaushalya=Kausalya, Sugriv=Sugriva, Jatayu, Shatrughna=Shatrughan, Luv=Lava=Lav, Kush=Kusha, Surpanakha=Shurpanakha=Soorpnakha
3 Manthara, Bali=Vali=Baali, Angad=Angada, Shabari=Sabari, Sumitra, Jambavan=Jamvant=Jambavant, Mandodari, Valmiki, Janak=Janaka, Urmila, Maricha=Mareech=Marich, Vishwamitra=Vishvamitra, Vashishtha=Vasishtha
4 Ahalya=Ahilya, Nal=Nala, Neel=Nila, Sampati, Kevat=Guha=Nishadraj, Tara, Trijata, Akshaya Kumar=Aksha=Akshayakumara, Tadaka=Tataka=Taraka, Khar=Khara, Dushan=Dushana, Parashuram=Parashurama, Subahu, Shravan Kumar=Shravana, Anjani=Anjana, Kesari, Lankini, Ahiravan=Mahiravana, Sulochana, Shanta
5 Malyavan=Malyavantha, Atikaya, Mandavi, Shrutakirti, Sumantra=Sumant, Kabandha, Viradha=Viradh, Rishyasringa=Rishyashringa, Dhanyamalini, Prahasta, Narantaka, Devantaka, Trishira, Simhika=Sinhika, Surasa, Makardhwaja=Makardhwaj, Ruma, Kushadhvaja=Kushadhwaj, Vishrava, Kaikesi=Kaikasi, Shatananda, Sushena=Sushen, Gautama=Gautam, Agastya, Bharadwaj=Bharadvaja, Sharabhanga, Sutikshna, Nikumbha, Kumbha, Dvivida, Mainda, Sarama, Shambuka, Kubera=Kuber, Dadhimukha, Sharan=Sarana, Gavaksha
? pm | Name someone who has been Prime Minister of India | भारत के कोई प्रधानमंत्री बताओ, आज के या पुराने | p
1 Narendra Modi=Narendra Damodardas Modi=Modi=NaMo, Jawaharlal Nehru=Pandit Nehru=Nehru=Panditji, Indira Gandhi=Indira Priyadarshini Gandhi=Indira, Manmohan Singh=Manmohan
2 Rajiv Gandhi=Rajiv, Atal Bihari Vajpayee=Vajpayee=Atal Ji, Lal Bahadur Shastri=Shastri
3 PV Narasimha Rao=Narasimha Rao=Narsimha Rao=Pamulaparthi Venkata Narasimha Rao, Morarji Desai=Morarji=Morarji Bhai, Deve Gowda=HD Deve Gowda=Devegowda=HD Devegowda
4 VP Singh=Vishwanath Pratap Singh=Vishwanath Pratap, Chaudhary Charan Singh=Charan Singh=Chaudhary Charan, IK Gujral=Inder Kumar Gujral=Gujral, Chandra Shekhar=Chandrashekhar=Chandra Shekhar Singh
5 Gulzarilal Nanda=Gulzari Lal Nanda=Nanda
? president | Name someone who has been President of India, including acting | भारत के कोई राष्ट्रपति बताओ, कार्यवाहक भी चलेंगे | p
1 APJ Abdul Kalam=Abdul Kalam=Kalam=APJ, Droupadi Murmu=Draupadi Murmu=Murmu, Rajendra Prasad=Dr Rajendra Prasad
2 Pratibha Patil=Pratibha Devisingh Patil, Pranab Mukherjee=Pranab Kumar Mukherjee, Ram Nath Kovind=Ramnath Kovind=Kovind, Sarvepalli Radhakrishnan=S Radhakrishnan=Radhakrishnan
3 Zakir Husain=Zakir Hussain=Zakir, Giani Zail Singh=Zail Singh, KR Narayanan=K R Narayanan=Narayanan
4 VV Giri=Varahagiri Venkata Giri=Giri, Shankar Dayal Sharma=Sharma, R Venkataraman=Ramaswamy Venkataraman=Venkataraman, Neelam Sanjiva Reddy=Sanjiva Reddy=Sanjeeva Reddy=Reddy, Fakhruddin Ali Ahmed=Fakhruddin Ahmed
5 Mohammad Hidayatullah=Hidayatullah, BD Jatti=Basappa Danappa Jatti=B D Jatti
? azadi | Name someone who fought for India's freedom | भारत का कोई स्वतंत्रता सेनानी बताओ | p
1 Mahatma Gandhi=Gandhiji=MK Gandhi, Bhagat Singh, Subhas Chandra Bose=Netaji=Subhash Chandra Bose, Chandra Shekhar Azad=Chandrashekhar Azad, Jawaharlal Nehru
2 Rani Lakshmibai=Rani Laxmibai=Jhansi ki Rani=Lakshmi Bai, Sardar Vallabhbhai Patel=Sardar Patel, Mangal Pandey, Lala Lajpat Rai, Bal Gangadhar Tilak=Lokmanya Tilak, Rajguru=Shivaram Rajguru, Sukhdev Thapar=Sukhdev, Sarojini Naidu, Lal Bahadur Shastri
3 Ram Prasad Bismil, Ashfaqulla Khan, Khudiram Bose, Tatya Tope=Tantia Tope, Gopal Krishna Gokhale, Bipin Chandra Pal, Udham Singh, Maulana Abul Kalam Azad=Maulana Azad, Annie Besant, Bahadur Shah Zafar, Birsa Munda, VD Savarkar=Veer Savarkar, Dadabhai Naoroji, Khan Abdul Ghaffar Khan=Frontier Gandhi, C Rajagopalachari=Rajaji, Rajendra Prasad, BR Ambedkar=Babasaheb Ambedkar, Tipu Sultan
4 Batukeshwar Dutt, Aruna Asaf Ali, Begum Hazrat Mahal, Nana Saheb=Nana Sahib, Kunwar Singh=Veer Kunwar Singh, VO Chidambaram Pillai=VOC, Subramania Bharati=Bharathiyar, Alluri Sitarama Raju, Chittaranjan Das=CR Das, Motilal Nehru, Kasturba Gandhi, Lakshmi Sahgal=Captain Lakshmi, Surya Sen=Masterda, Matangini Hazra, Bhikaji Cama=Madam Cama, Sucheta Kripalani, Vinoba Bhave, Jayaprakash Narayan, Ram Manohar Lohia, Usha Mehta, Aurobindo Ghosh=Sri Aurobindo, Madan Mohan Malaviya, Kittur Chennamma=Rani Chennamma, Veerapandiya Kattabomman=Kattabomman, Jatindra Nath Das=Jatin Das, Pritilata Waddedar, K Kamaraj, Sarat Chandra Bose
5 Tirupur Kumaran=Kodi Kaatha Kumaran, Rani Gaidinliu, Kanaklata Barua, Potti Sreeramulu, Bagha Jatin=Jatindranath Mukherjee, Durgawati Devi=Durga Bhabhi, Rajendra Lahiri, Roshan Singh, Kalpana Datta, Bina Das, Velu Nachiyar, Komaram Bheem, Sidhu Murmu=Sidhu Kanhu, Vasudev Balwant Phadke, Madan Lal Dhingra, Kartar Singh Sarabha, Lala Har Dayal, Shyamji Krishna Varma, Rash Behari Bose, Sangolli Rayanna, U Tirot Sing=Tirot Sing, Maniram Dewan, Gopinath Bordoloi, Pingali Venkayya, Tanguturi Prakasam, Kamaladevi Chattopadhyay, Rajkumari Amrit Kaur, NG Ranga, Jhalkari Bai, Uda Devi, Baji Rout, Kushal Konwar, Chapekar=Damodar Chapekar, Anant Kanhere, Hemu Kalani, Barindra Ghosh, Vanchinathan, Peer Ali Khan, Acharya Kripalani=JB Kripalani, Tilka Manjhi, Govind Guru, Saifuddin Kitchlew, Hakim Ajmal Khan
? rajvansh | Name a dynasty that ruled in India | भारत पर राज करने वाला कोई राजवंश बताओ
1 Mughal=Mughals=Mughal Empire, Maurya=Mauryan=Mauryas, Gupta=Guptas, Maratha=Marathas=Bhonsle, Chola=Cholas=Chozha
2 Rajput=Rajputs, Khilji=Khalji, Tughlaq=Tughlak, Lodi=Lodhi, Slave=Slave Dynasty=Mamluk=Ghulam, Vijayanagara=Vijayanagar, Pandya=Pandyas, Chera=Cheras, Pallava=Pallavas, Kushan=Kushana=Kushans
3 Chalukya=Chalukyas, Rashtrakuta=Rashtrakutas, Pala=Palas, Peshwa=Peshwas, Sayyid=Syed, Nanda=Nandas, Satavahana=Satavahanas, Hoysala=Hoysalas, Chauhan=Chahamana=Chauhans, Nizam=Asaf Jahi=Nizams, Sisodia=Mewar, Scindia=Shinde, Bahmani, Suri=Sur
4 Kakatiya=Kakatiyas, Haryanka, Shishunaga=Shaishunaga, Shunga=Sunga, Sena=Senas, Chandela=Chandel=Chandelas, Paramara=Parmar, Pratihara=Gurjara Pratihara=Pratiharas, Solanki, Ahom=Ahoms, Wodeyar=Wadiyar, Holkar, Gaekwad, Rathore=Rathores, Kachwaha=Kachhwaha, Vakataka=Vakatakas, Kadamba=Kadambas, Yadava=Seuna=Yadavas, Adil Shahi, Qutb Shahi, Nizam Shahi, Tomar=Tomara, Travancore, Pushyabhuti=Vardhana=Vardhan, Kalachuri
5 Western Ganga=Ganga, Eastern Ganga, Gajapati, Kanva=Kanvas, Karkota, Lohara, Shaka=Saka=Western Kshatrapa=Kshatrapa, Maitraka, Maukhari, Gahadavala, Ikshvaku=Ikshvakus, Vishnukundina, Shilahara, Reddy, Musunuri Nayaka, Nayak=Nayaka=Madurai Nayak, Bhauma Kara, Zamorin=Samoothiri, Manikya, Barid Shahi, Imad Shahi, Faruqi=Farooqi, Sharqi, Kalabhra=Kalabhras, Chutu, Abhira, Naga, Koch, Kamata, Varman=Varmana, Mlechchha, Utpala, Alupa=Alupas, Keladi, Dogra, Bundela, Vaghela, Chudasama, Jadeja, Chutia, Meitei=Ningthouja
? bharatratna | Name someone awarded the Bharat Ratna | भारत रत्न से सम्मानित कोई हस्ती बताओ | p
1 Sachin Tendulkar, APJ Abdul Kalam=Abdul Kalam, Lata Mangeshkar, Atal Bihari Vajpayee
2 Mother Teresa, BR Ambedkar=Babasaheb Ambedkar, Jawaharlal Nehru, Indira Gandhi, Sarvepalli Radhakrishnan=S Radhakrishnan, Vallabhbhai Patel=Sardar Patel, Pranab Mukherjee, LK Advani=Lal Krishna Advani, Rajiv Gandhi
3 CV Raman, Rajendra Prasad, Satyajit Ray, Amartya Sen, Lal Bahadur Shastri, Nelson Mandela, JRD Tata, Ravi Shankar=Pandit Ravi Shankar, Bismillah Khan=Ustad Bismillah Khan, PV Narasimha Rao=Narasimha Rao, Karpoori Thakur, MS Swaminathan, Charan Singh=Chaudhary Charan Singh, Bhimsen Joshi, C Rajagopalachari=Rajaji, Maulana Abul Kalam Azad=Maulana Azad=Abul Kalam Azad
4 CNR Rao, Bhupen Hazarika, Madan Mohan Malaviya, M Visvesvaraya=Visvesvaraya=Vishweshwaraiya, MS Subbulakshmi, MG Ramachandran=MGR, Morarji Desai, Jayaprakash Narayan=JP Narayan, Nanaji Deshmukh, Abdul Ghaffar Khan=Khan Abdul Ghaffar Khan=Frontier Gandhi, K Kamaraj, Vinoba Bhave, Gulzarilal Nanda, VV Giri, Zakir Husain=Zakir Hussain
5 Bhagwan Das, Govind Ballabh Pant, Dhondo Keshav Karve=DK Karve=Maharshi Karve, Bidhan Chandra Roy=BC Roy, Purushottam Das Tandon, Pandurang Vaman Kane=PV Kane, Aruna Asaf Ali, C Subramaniam, Gopinath Bordoloi
? mughal | Name a Mughal emperor | कोई मुग़ल बादशाह बताओ | p
1 Akbar, Babur, Shah Jahan, Aurangzeb
2 Humayun, Jahangir, Bahadur Shah Zafar
3 Bahadur Shah I, Muhammad Shah, Shah Alam II, Akbar Shah II, Farrukhsiyar, Jahandar Shah
4 Ahmad Shah Bahadur, Alamgir II, Shah Jahan II, Rafi ud-Darajat, Shah Jahan III
5 Muhammad Ibrahim, Rafi ud-Daulat, Nikusiyar
? freedomfighter | Name a freedom fighter of India | भारत के कोई स्वतंत्रता सेनानी बताओ | p
1 Mahatma Gandhi=Gandhi, Bhagat Singh, Subhas Chandra Bose=Netaji, Jawaharlal Nehru
2 Sardar Patel=Vallabhbhai Patel, Bal Gangadhar Tilak=Tilak, Lala Lajpat Rai, Gopal Krishna Gokhale, Maulana Abul Kalam Azad=Abul Kalam Azad, Rajendra Prasad
3 Chandra Shekhar Azad, Ram Prasad Bismil, Ashfaqulla Khan, Batukeshwar Dutt, Sarojini Naidu, Annie Besant, Dadabhai Naoroji, Madan Mohan Malaviya, Motilal Nehru, C Rajagopalachari=Rajaji, Jayaprakash Narayan, Ram Manohar Lohia, Chittaranjan Das=Deshbandhu
4 Mangal Pandey, Rani Lakshmibai=Jhansi ki Rani, Nana Saheb, Tantia Tope, Kunwar Singh, Begum Hazrat Mahal, Birsa Munda, Khan Abdul Ghaffar Khan=Frontier Gandhi, Aruna Asaf Ali, Sucheta Kripalani, Kamala Nehru, Vijaya Lakshmi Pandit, Usha Mehta, Pritilata Waddedar, Kalpana Datta, Surya Sen=Masterda, Bagha Jatin, Khudiram Bose, Prafulla Chaki, Vasudev Balwant Phadke, Bipin Chandra Pal, Lala Hardayal, Shyamji Krishna Varma, Bhikaji Cama, V O Chidambaram Pillai, Alluri Sitarama Raju
5 Jatindra Nath Das=Jatin Das, Shivaram Rajguru=Rajguru, Sukhdev Thapar=Sukhdev, Bhai Parmanand, Ajit Singh, Ras Behari Bose, Mohan Singh, Lakshmi Sahgal=Captain Lakshmi, Hemu Kalani, Matangini Hazra, Kanaklata Barua, Kushal Konwar, Gopinath Bordoloi, Tirot Sing, Rani Gaidinliu=Gaidinliu, Haipou Jadonang, Veer Surendra Sai, Bakshi Jagabandhu
? movement | Name a movement in India's freedom struggle | स्वतंत्रता संग्राम का कोई आंदोलन बताओ
1 Quit India Movement, Non-Cooperation Movement, Civil Disobedience Movement, Dandi March=Salt March
2 Swadeshi Movement, Khilafat Movement, Home Rule Movement, Champaran Satyagraha, Kheda Satyagraha, Ahmedabad Mill Strike
3 Bardoli Satyagraha, Rowlatt Satyagraha, Individual Satyagraha, Jungle Satyagraha, Kisan Sabha movement, Moplah rebellion, Rampa rebellion
4 Tebhaga movement, Telangana movement, Naxalbari uprising, Bhoodan movement, Sarvodaya movement, Eka movement, Indigo revolt, Pabna uprising, Deccan riots, Bhil rebellion, Santhal rebellion
5 Vaikom Satyagraha, Guruvayur Satyagraha, Temple Entry Movement, Self-Respect Movement, Flag Satyagraha, Awadh Peasant Movement, Goa Liberation Movement, Ho rebellion, Kol rebellion, Khurda rebellion, Paika rebellion, Chuar rebellion, Bhumij rebellion
? battle | Name a famous battle fought in India | भारत में लड़ा गया कोई मशहूर युद्ध बताओ
1 Battle of Plassey, Battle of Buxar, Battle of Panipat, Battle of Haldighati
2 Battle of Talikota, Battle of Khanwa, Battle of Chausa, Battle of Ghaghra, Battle of Wandiwash, Battle of Srirangapatna
3 Battle of Assaye, Battle of Laswari, Battle of Delhi, Battle of Farrukhabad, Battle of Bharatpur, Battle of Mudki, Battle of Ferozeshah, Battle of Sobraon, Battle of Aliwal, Battle of Chillianwala, Battle of Gujrat
4 Battle of Koregaon, Battle of Kirkee, Battle of Wadgaon, Battle of Kharda, Battle of Palkhed, Battle of Bhopal, Battle of Porto Novo, Battle of Pollilur
5 Battle of Adyar, Battle of Colachel, Battle of Chengam, Battle of Bedara, Battle of Ambur, Battle of Trichinopoly, Battle of Arcot, Battle of Seringapatam
? empire | Name an empire or kingdom that ruled in India | भारत में राज करने वाला कोई साम्राज्य या राज्य बताओ
1 Mughal Empire, Maurya Empire=Mauryan Empire, Gupta Empire, Maratha Empire=Maratha Confederacy
2 Chola Empire=Chola Kingdom, Vijayanagara Empire, Delhi Sultanate, Sikh Empire, Ahom Kingdom, Pallava Kingdom, Chalukya dynasty=Chalukyas
3 Rashtrakuta dynasty, Pala Empire, Kushan Empire, Satavahana dynasty, Hoysala Empire, Kakatiya dynasty, Gajapati Empire, Chera dynasty, Pandya dynasty, Nanda Empire, Shunga Empire
4 Bahmani Sultanate, Bijapur Sultanate, Golconda Sultanate, Ahmadnagar Sultanate, Bidar Sultanate, Berar Sultanate, Malwa Sultanate, Gujarat Sultanate, Jaunpur Sultanate, Bengal Sultanate, Mamluk dynasty, Khilji dynasty, Tughlaq dynasty, Sayyid dynasty, Lodi dynasty
5 Kadamba dynasty, Western Ganga dynasty, Vakataka dynasty, Kalachuri dynasty, Paramara dynasty, Chandela dynasty, Solanki dynasty=Chaulukya, Tomara dynasty, Sisodia dynasty, Rathore dynasty, Kachwaha dynasty, Scindia dynasty, Holkar dynasty, Gaekwad dynasty, Peshwa dynasty, Bhonsle dynasty, Nizam dynasty
? ivc | Name an Indus Valley Civilisation site | सिंधु घाटी सभ्यता का कोई स्थल बताओ
1 Harappa, Mohenjo-daro, Lothal, Dholavira
2 Kalibangan, Rakhigarhi, Chanhudaro, Ganweriwala, Ropar, Alamgirpur
3 Surkotada, Desalpur, Rojdi, Rangpur, Bhagatrav, Kuntasi, Balakot, Sutkagendor, Amri
4 Rehman Dheri, Mehrgarh, Nausharo, Kot Diji, Lakhanjo-daro, Judeirjo-daro, Padri, Nagwada, Kanmer, Shikarpur
5 Bhirrana, Kunal, Farmana, Baror, Sanauli, Mitathal, Banawali, Balu, Hulas, Sanghol, Rohira, Mahorana, Bagasra, Oriyo Timbo, Ratanpura, Juni Kuran, Valabhi

# zindagi | Everyday India | रोज़ का भारत
? bhasha | Name a language of India | भारत की कोई भाषा बताओ
1 Hindi, Tamil, Telugu, Bengali=Bangla, Marathi, Punjabi, Gujarati
2 Malayalam, Kannada, Urdu, Sanskrit, Odia=Oriya, Bhojpuri, English
3 Assamese=Asamiya, Kashmiri, Konkani, Sindhi, Maithili, Nepali, Tulu, Rajasthani, Haryanvi, Marwari, Awadhi
4 Manipuri=Meitei=Meiteilon, Bodo, Dogri, Santali=Santhali, Magahi=Magadhi, Chhattisgarhi, Garhwali, Kumaoni, Khasi, Garo, Mizo, Ladakhi, Kodava=Coorgi=Kodava Takk, Braj=Braj Bhasha, Bundeli=Bundelkhandi, Kutchi=Kachchhi, Gondi, Mewari, Pahari, Kokborok, Ho, Mundari, Pali, Nagamese, Angika, Sikkimese=Bhutia
5 Ao, Angami, Lepcha, Limbu, Nicobarese=Nicobari, Great Andamanese=Andamanese, Toda, Badaga, Irula, Kurukh=Oraon, Kui, Kuvi, Khandeshi=Ahirani, Halbi, Bhili, Korku, Kharia, Sora=Savara, Karbi, Mising=Mishing, Tiwa, Dimasa, Rabha, Adi, Apatani, Nyishi, Monpa, Tangkhul, Thadou, Sema=Sumi, Lotha, Konyak, Beary=Byari, Sankethi, Saurashtra=Sourashtra, Bajjika, Nimadi, Malvi, Balti, Shina, Burushaski, Gojri=Gujari, Kinnauri, Bhadarwahi, Sadri=Nagpuri, Sambalpuri=Kosli, Kuki, Jarawa, Bagheli, Prakrit, Kolami, Lambadi=Banjara, Bishnupriya Manipuri=Bishnupriya, Purik
? tyohar | Name a festival celebrated in India | भारत में मनाया जाने वाला कोई त्योहार बताओ
1 Diwali=Deepawali=Deepavali, Holi, Eid=Eid ul Fitr=Id, Christmas=Bada din, Raksha Bandhan=Rakhi
2 Dussehra=Vijayadashami=Dasara, Navratri=Navaratri, Ganesh Chaturthi=Vinayaka Chaturthi, Durga Puja, Makar Sankranti=Sankranti=Uttarayan, Pongal, Onam, Lohri, Janmashtami=Krishna Jayanti, Baisakhi=Vaisakhi, Maha Shivaratri=Shivratri=Mahashivratri, Chhath=Chhath Puja
3 Bhai Dooj=Bhai Duj=Bhau Beej, Karva Chauth=Karwa Chauth, Gudi Padwa, Ugadi, Bihu, Bakrid=Eid al Adha=Eid ul Adha=Bakra Eid, Muharram, Guru Nanak Jayanti=Gurpurab=Guru Purab, Basant Panchami=Vasant Panchami=Saraswati Puja, Ram Navami, Dhanteras, Rath Yatra, Teej=Hariyali Teej, Buddha Purnima=Buddha Jayanti, Easter, Good Friday, Kumbh Mela=Kumbh, Mahavir Jayanti, Govardhan Puja
4 Vishu, Hanuman Jayanti, Hornbill Festival=Hornbill, Poila Boishakh=Pohela Boishakh, Losar, Nag Panchami, Guru Purnima, Akshaya Tritiya, Ahoi Ashtami, Paryushan, Kali Puja, Milad un Nabi=Eid e Milad, Tulsi Vivah, Navroz=Nowruz=Parsi New Year, Puthandu, Thrissur Pooram=Pooram, Dev Deepawali=Dev Diwali, Gangaur, Cheti Chand, Holika Dahan, Shab e Barat, Varalakshmi Vratam, Bathukamma, Vishwakarma Puja, Hemis Festival=Hemis, Pushkar Mela, Bonalu, Lakshmi Puja, Hareli, Jallikattu, Kartik Purnima
5 Sarhul, Karma=Karam, Nuakhai, Raja Parba=Raja, Wangala, Sekrenyi, Chapchar Kut, Moatsu, Thaipusam, Ambubachi=Ambubachi Mela, Bohag Bihu, Phool Dei, Harela, Igas=Igas Bagwal, Sair, Ganga Dussehra, Attukal Pongala, Theyyam, Sao Joao, Bhogi, Madhushravani, Jamshedi Navroz, Lai Haraoba, Ningol Chakouba, Yaoshang, Behdienkhlam, Nongkrem, Dree, Solung, Nyokum, Saga Dawa, Phulaich, Jur Sital, Samvatsari, Khordad Sal, Karthigai Deepam=Karthigai, Aadi Perukku, Pola=Bail Pola, Chithirai, Sharad Purnima=Kojagiri, Sama Chakeva, Bhagoria, Hola Mohalla, Cheiraoba, Torgya, Myoko, Tokhu Emong
? vadya | Name a musical instrument played in Indian music | भारतीय संगीत में बजने वाला कोई वाद्य बताओ
1 Tabla, Sitar, Harmonium, Dholak, Bansuri=Flute=Basuri
2 Veena=Rudra veena=Saraswati veena, Dhol, Shehnai=Shehnayi, Sarangi, Sarod, Mridangam, Santoor=Santur, Violin, Guitar, Tanpura=Tambura
3 Ghatam=Matka, Manjira=Manjeera, Nagada=Nagara, Damru=Damroo, Ektara, Been=Pungi, Pakhawaj, Nadaswaram=Nadhaswaram, Shankh=Conch, Jal tarang=Jaltarang, Ghungroo, Khol, Tasha, Chimta
4 Kanjira=Khanjira, Dilruba, Esraj, Chenda, Rabab=Rubab, Morchang=Morsing, Khartal=Kartal, Dafli=Duff=Daf=Daph, Thavil, Algoza=Alghoza, Edakka=Idakka, Dhak, Tumbi, Mohan veena, Swarmandal, Ravanahatha=Ravanhatta, Iktara Dotara=Dotara, Udukkai=Udukku, Dimdi, Mandolin, Pepa, Bulbul tarang, Parai=Thappu, Saxophone
5 Surbahar, Kamaicha, Sursingar, Gottuvadyam=Chitraveena, Yazh, Tar shehnai, Sundari, Maddale=Maddalam=Madhalam, Timila, Mizhavu, Pena, Tarpa, Pulluvan veena, Nadunkuni, Sambal, Tuntuna, Halgi, Khomok=Khamak=Ananda lahari, Gopichand=Gopiyantra, Kombu, Kuzhal=Kurum kuzhal, Ilathalam, Pung, Mashak=Bagpipe, Bhapang, Tamak, Madal, Murchang, Bhungal, Narsingha=Ransingha, Karnal, Gogona, Tabla tarang, Mayuri=Taus, Surpeti=Shruti box, Nagfani, Turhi=Tutari, Sarinda, Ghumot=Ghumat
? kapda | Name a traditional Indian garment | कोई पारंपरिक भारतीय पहनावा बताओ
1 Saree=Sari=Sadi, Kurta=Kurta pajama, Lehenga=Lehnga, Salwar kameez=Salwar suit=Salwar=Suit
2 Dhoti, Sherwani, Lungi, Dupatta=Chunni=Odhni, Pajama=Pyjama, Kurti, Pagdi=Turban=Pagri=Safa=Dastar, Ghagra=Ghaghra=Chaniya choli, Blouse=Choli
3 Anarkali, Churidar, Nehru jacket=Bandi=Modi jacket=Sadri, Patiala=Patiala salwar, Sharara, Shawl, Gamcha=Gamchha=Gamosa=Gamusa, Achkan, Gharara, Langot=Kaupina, Mundu=Veshti=Vesti, Bandhgala=Jodhpuri=Jodhpuri suit, Gandhi topi=Topi=Nehru cap
4 Angarkha=Angrakha, Mekhela chador=Mekhela sador=Mekhela, Phiran=Pheran, Jodhpurs, Pathani suit=Pathani=Kabuli=Khan dress, Half saree=Langa voni=Pavada davani, Kasavu=Mundum neriyathum=Set mundu, Pattu pavadai=Pattu pavada, Uttariya=Angavastram, Kediyu=Kediya, Burqa=Burka, Nauvari=Nauvari saree=Kashta saree, Pathani salwar, Jama, Farshi=Farshi salwar, Tehmat=Tehband, Himachali topi, Chogha=Choga
5 Puan=Puanchei, Phanek, Innaphi, Jainsem=Dhara, Dakmanda, Bakhu=Kho, Goncha, Risa, Rignai=Pachra, Dokhona, Perak, Pichhora=Pichora, Poshak, Luhanga, Rida, Antariya, Khada dupatta, Panche, Jhabla, Kanchuki, Peshwaz, Abochhini
? khel | Name a game Indian kids play, indoors or outdoors | भारतीय बच्चों का कोई खेल बताओ, घर का या मैदान का
1 Cricket=Gully cricket, Kabaddi, Kho kho, Ludo, Hide and seek=Chhupan chhupai=Luka chuppi=Chupan chupai=Hide n seek=I spy
2 Gilli danda=Gulli danda, Carrom, Football, Pakdam pakdai=Pakdan pakdai=Tag=Catch catch, Badminton, Snakes and ladders=Saanp seedhi, Kanche=Marbles=Goti, Pitthu=Lagori=Satoliya=Seven stones=Pittu, Stapu=Hopscotch=Kith kith=Langdi=Ikhat dukhat, Antakshari, Patangbazi=Kite flying=Patang, Chess=Shatranj, Hockey, Volleyball
3 Lattu=Spinning top=Bhawra, Chor police=Chor sipahi, Raja mantri chor sipahi=Raja mantri, Langdi tang=Langdi taang, Musical chairs, Rumaal chor=Kokla chhapaki=Rumal jhapatta, Vish amrit=Vish amrut, Blind man's buff=Aankh micholi=Ankh micholi, Unch neech=Oonch neech, Skipping rope=Rassi kood=Skipping, Tug of war=Rassa kashi, Business=Monopoly=Vyapar, Ghar ghar=House house, Dark room, Chidiya ud, Name place animal thing, Tic tac toe=Zero kata=Noughts and crosses, Posham pa=Poshampa, Statue, Cards=Taash, Uno, Table tennis
4 Chaupar=Chausar=Pachisi, Gutte=Gitti=Five stones=Gatte, Atya patya, Dog and the bone=Dog and bone, Akkad bakkad=Akkad bakkad bambe bo, Hand cricket=Odd even, Book cricket, Nadi pahad=Nadi parvat, Ice water=Baraf pani=Lock and key=Vish amrit baraf, Red light green light, Chinese whispers=Kaan mein baat, Raja rani, Simon says, Dumb charades, Tyre race=Tyre, WWE cards=Trump cards, FLAMES, Dots and boxes, Chain chain=Saakli=Chain, Lemon and spoon race=Nimbu race, Sack race=Bori race, Gulel=Slingshot, Scrabble, Mallakhamb, Colour colour=Colour colour which colour, Kushti=Wrestling
5 Pallanguzhi=Pallankuzhi=Ali guli mane, Dahi handi, Bagh chal=Aadu puli=Aadu puli attam=Lambs and tigers, Chaukabara=Chowka bhara=Ashta chamma=Katte mane, Dhopkhel, Yubi lakpi, Surr, Hututu, Nondi, Kitti pul, Gend tadi=Maram pitti=Maar gend, Insuknawr, Thoda, Kiliyanthattu, Navakankari=Nine men's morris=Daadi, Poothamkolli, Sagol kangjei, Kang, Khong kangjei, Ganjifa, Vaikuntapali=Parama padam=Moksha patam, Ghoda jamal khaye=Ghoda badam khaye, Uriyadi, Solah guti=Sholo guti, Sikdi
? nritya | Name a dance form of India | भारत का कोई नृत्य बताओ
1 Bharatanatyam=Bharatnatyam, Kathak, Bhangra, Garba
2 Kathakali, Odissi, Kuchipudi, Lavani, Dandiya=Dandiya raas, Ghoomar, Gidda=Giddha
3 Mohiniyattam=Mohiniattam, Manipuri=Manipuri raas, Bihu, Sattriya, Kalbelia, Chhau, Nautanki, Yakshagana
4 Theyyam, Rouf=Ruf, Karakattam, Raas=Raas leela=Ras lila, Tamasha, Koli=Koli dance, Kummi, Kolattam, Dhunuchi, Cheraw=Bamboo dance, Baul, Jhumar=Jhumair=Jhoomar, Nati, Kaksar, Santhali=Santali dance, Oppana, Thiruvathira=Thiruvathirakali, Bhavai, Kacchi ghodi=Kachhi ghodi, Tippani, Perini=Perini Shivatandavam, Dollu kunitha, Panthi, Puliyattam=Pilivesha=Tiger dance, Malwai giddha, Poikkal kuthirai, Matki, Terah taali
5 Lambadi, Dhimsa, Sambalpuri=Dalkhai, Gotipua, Karma=Karam dance, Hojagiri, Wangala, Bagurumba, Koodiyattam=Kutiyattam, Ottamthullal=Thullal, Chakyar koothu, Mayilattam, Veeragase=Veerabhadra, Kamsale, Fugdi, Dekhni=Dekhnni, Dhalo, Chang lo, Nongkrem, Laho, Thang ta, Singhi chham=Snow lion dance, Cham=Chham, Jabro, Kud=Kudd, Hafiza, Chholiya=Choliya, Jhora, Langvir nritya=Langvir, Jagar, Bidesia, Jat jatin, Paika, Domkach, Gambhira, Rai=Raai, Gaur maria=Bison horn, Saila, Raut nacha, Siddi dhamal=Dhamal, Gair, Chari=Chari dance, Margamkali, Kakkarissi, Velakali, Burrakatha, Mando, Jawara, Lezim=Lazim, Sua, Padayani
? gaadi | Name a car, bike or scooter company that has sold in India | भारत में गाड़ी, बाइक या स्कूटर बेचने वाली कोई कंपनी बताओ
1 Tata=Tata Motors, Maruti Suzuki=Maruti=Suzuki, Mahindra=M&M, Honda, Hero=Hero Honda=Hero MotoCorp, Bajaj
2 Hyundai, Toyota, Royal Enfield=Enfield=Bullet, TVS, BMW, Mercedes-Benz=Mercedes=Benz, Audi, Kia, Yamaha, Ola=Ola Electric, KTM
3 Ford, Renault, Skoda, Volkswagen=VW, MG=MG Motor=Morris Garages, Ather, Jeep, Nissan, Jawa, Hindustan Motors=Ambassador=Contessa, Kawasaki, Tesla, Jaguar, Land Rover=Range Rover, Lamborghini, Ferrari, Rolls-Royce=Rolls Royce, Volvo, Porsche, Vespa=Piaggio, Harley-Davidson=Harley, Lexus, Ducati, BYD
4 Citroen, Chevrolet=GM=General Motors, Fiat, Mini=Mini Cooper, Force Motors=Force, Isuzu, Triumph, Datsun, Mitsubishi, Yezdi, LML, Premier=Padmini=Premier Padmini, Bentley, Aston Martin, Maserati, Aprilia, Benelli, Kinetic, Revolt, Ashok Leyland=Leyland, Husqvarna, VinFast, Eicher, Hero Electric, Okinawa, Rajdoot=Escorts, McLaren, BSA
5 Daewoo, Opel, Standard=Standard Motors, Reva=Mahindra Reva, San Motors=San Storm, Sipani=Dolphin, DC=DC Design=DC Avanti, ICML=Rhino, Indian Motorcycle=Indian, Hyosung, Moto Guzzi, MV Agusta, Ultraviolette, Tork, Ampere, Lambretta, Vijay Super=Scooters India, Ideal Jawa, Allwyn, Moto Morini, Keeway, Zontes, CFMoto, QJ Motor, Bugatti, Lotus, Simple Energy=Simple, River, Matter, Oben, Pravaig, Bounce, Vida, Vayve, Strom Motors, Peugeot, Pure EV, Odysse
? sport | Name a sport played in India | भारत में खेला जाने वाला कोई खेल बताओ
1 Cricket, Football, Hockey, Kabaddi
2 Badminton, Tennis, Chess, Athletics, Wrestling, Boxing, Shooting, Table tennis
3 Volleyball, Basketball, Kho kho, Archery, Weightlifting, Swimming, Golf, Squash, Billiards, Cycling, Gymnastics, Judo
4 Polo, Snooker, Handball, Baseball, Softball, Rugby, Roller skating, Fencing, Taekwondo, Wushu, Karate, Kayaking, Canoeing, Sepak takraw, Mallakhamb, Gatka, Silambam, Kalaripayattu
5 Yachting, Equestrian, Triathlon, Modern pentathlon, Ice hockey, Figure skating, Skiing, Snowboarding, Sport climbing, Skateboarding, Surfing, Netball, Korfball, Floorball, Ultimate frisbee, Pickleball, Padel, Darts, Bridge, Carrom
? crop | Name a crop grown in India | भारत में उगाई जाने वाली कोई फ़सल बताओ
1 Rice=Paddy, Wheat, Sugarcane, Cotton
2 Maize=Corn, Jowar, Bajra, Ragi, Tea, Coffee, Jute
3 Groundnut, Mustard=Sarson, Soybean, Sunflower, Sesame=Til, Gram=Chana, Arhar=Tur, Moong, Urad, Masoor, Barley=Jau
4 Rubber, Coconut, Cashew, Areca nut=Supari, Cardamom, Pepper, Turmeric, Ginger, Chilli, Banana, Mango, Grapes, Orange, Apple, Pomegranate, Guava, Papaya
5 Saffron, Vanilla, Cocoa, Indigo, Opium, Tobacco, Betel leaf=Pan, Isabgol, Guar, Castor, Linseed, Niger, Kodo, Kutki, Buckwheat, Amaranth, Bamboo, Mentha, Lemongrass, Citronella, Vetiver, Patchouli, Rose, Marigold, Jasmine
? animal | Name an animal found in India | भारत में पाया जाने वाला कोई जानवर बताओ
1 Tiger, Lion, Elephant, Monkey
2 Leopard, Bear, Deer, Crocodile, Snake, Cow, Dog, Cat, Horse
3 Rhinoceros, Wild buffalo, Gaur, Sambar, Chital, Nilgai, Wild boar, Jackal, Fox, Wolf, Hyena, Sloth bear, Panther, Snow leopard, Musk deer, Yak, Camel, Donkey, Goat, Sheep, Pig
4 Pangolin, Civet, Mongoose, Otter, Porcupine, Hare, Squirrel, Flying squirrel, Bat, Bandicoot, Hedgehog, Loris, Langur, Macaque, Gibbon, Hoolock, Red panda
5 Caracal, Rusty spotted cat, Fishing cat, Leopard cat, Jungle cat, Desert cat, Clouded leopard, Marbled cat, Blackbuck, Chinkara, Gazelle, Chousingha, Mouse deer, Barking deer, Sangai, Nilgiri tahr, Himalayan tahr, Bharal, Serow, Goral, Argali, Kiang, Chiru, Wild ass, Dugong, Gangetic dolphin, Indus dolphin, Gharial, Monitor lizard, Python, King cobra, Viper, Krait, Cobra
? bird | Name a bird found in India | भारत में पाया जाने वाला कोई पक्षी बताओ
1 Peacock, Crow, Parrot, Pigeon
2 Sparrow, Eagle, Owl, Myna, Kingfisher, Swan, Duck, Hen, Vulture, Kite
3 Hornbill, Woodpecker, Koel, Cuckoo, Bulbul, Sunbird, Tailorbird, Magpie robin, Hoopoe, Roller, Bee-eater, Drongo, Shikra, Falcon, Osprey, Stork, Heron, Egret, Crane, Flamingo, Pelican, Ibis, Spoonbill
4 Great Indian bustard, Lesser florican, Bengal florican, Sarus crane, Black-necked crane, Siberian crane, Painted stork, Adjutant stork, Spot-billed pelican, Great hornbill, Malabar hornbill, Nicobar pigeon, Emerald dove, Red jungle fowl, Grey jungle fowl, Tragopan, Monal, Koklass, Cheer pheasant, Kalij pheasant, Peafowl, Spur fowl
5 Jerdon's courser, Forest owlet, Himalayan quail, Pink-headed duck, White-rumped vulture, Slender-billed vulture, Long-billed vulture, Red-headed vulture, Egyptian vulture, Bearded vulture, Steppe eagle, Pallas's fish eagle, White-bellied sea eagle, Amur falcon, Lesser kestrel, Sociable lapwing, Indian skimmer, River tern, Crab plover, Ibisbill, Indian courser, Yellow-wattled lapwing
? scheme | Name a government scheme of India | भारत की कोई सरकारी योजना बताओ
1 MGNREGA=MGNREGS, Swachh Bharat Abhiyan=Swachh Bharat, Ayushman Bharat, Jan Dhan Yojana=PMJDY
2 Ujjwala Yojana=PMUY, PM-KISAN, Make in India, Digital India, Startup India, Skill India, Beti Bachao Beti Padhao, Mid-Day Meal=PM POSHAN
3 Pradhan Mantri Awas Yojana=PMAY, Saubhagya, Atal Pension Yojana=APY, Sukanya Samriddhi, Mudra Yojana, Stand Up India, Fasal Bima Yojana=PMFBY, Soil Health Card, Jal Jeevan Mission, AMRUT, Smart Cities Mission, Namami Gange
4 Jan Aushadhi, Poshan Abhiyaan, Mission Indradhanush, PM Garib Kalyan, Garib Kalyan Anna Yojana, One Nation One Ration Card, e-Shram, PM SVANidhi, KUSUM, UJALA, FAME India, PLI scheme, Semicon India
5 Aspirational Districts Programme, Mission Karmayogi, PM Gati Shakti, National Logistics Policy, Sansad Adarsh Gram Yojana, Van Dhan Yojana, GoBARdhan, Jal Shakti Abhiyan, Atal Bhujal Yojana, Swadesh Darshan, PRASHAD, UDAN, Bharatmala, Sagarmala, Dedicated Freight Corridor
? bank | Name a bank in India | भारत का कोई बैंक बताओ
1 SBI=State Bank of India, HDFC Bank, ICICI Bank, RBI=Reserve Bank of India
2 Axis Bank, Kotak Mahindra Bank, Punjab National Bank=PNB, Bank of Baroda, Canara Bank, Union Bank of India, Bank of India, IDBI Bank
3 Yes Bank, IndusInd Bank, Federal Bank, South Indian Bank, Karur Vysya Bank, City Union Bank, Karnataka Bank, Dhanlaxmi Bank, RBL Bank, Bandhan Bank, IDFC First Bank, AU Small Finance Bank, Equitas, Ujjivan, Jana Small Finance Bank
4 Central Bank of India, Indian Bank, Indian Overseas Bank, UCO Bank, Bank of Maharashtra, Punjab and Sind Bank, Andhra Bank, Corporation Bank, Allahabad Bank, Oriental Bank of Commerce, Vijaya Bank, Dena Bank, Syndicate Bank, United Bank of India, State Bank of Hyderabad, State Bank of Mysore, State Bank of Patiala, State Bank of Travancore
5 Nainital Bank, Citibank, HSBC, Standard Chartered, Deutsche Bank, DBS Bank, Barclays, JP Morgan, Bank of America, BNP Paribas, Societe Generale, Mizuho, MUFG, Sumitomo Mitsui, UBS, Rabobank, Mashreq, Emirates NBD, First Abu Dhabi Bank, Qatar National Bank

# sitare | Stars and icons | सितारे
? serial | Name a Hindi TV show, old or new | कोई हिंदी टीवी शो बताओ, नया या पुराना
1 Taarak Mehta Ka Ooltah Chashmah=TMKOC=Taarak Mehta, CID, Kaun Banega Crorepati=KBC, Bigg Boss=Big Boss, Kyunki Saas Bhi Kabhi Bahu Thi=KSBKBT, Anupamaa=Anupama
2 Ramayan=Ramayana, Mahabharat=Mahabharata, The Kapil Sharma Show=Kapil Sharma Show=Comedy Nights with Kapil, Shaktimaan, Yeh Rishta Kya Kehlata Hai=YRKKH, Kumkum Bhagya, Indian Idol, Naagin, Bhabiji Ghar Par Hain=Bhabhiji, Sarabhai vs Sarabhai=Sarabhai, Crime Patrol, Khatron Ke Khiladi=KKK=Fear Factor, Splitsvilla, Roadies=MTV Roadies, Shark Tank India=Shark Tank, Balika Vadhu
3 Kasautii Zindagii Kay=Kasauti Zindagi Kay, Kahaani Ghar Ghar Kii=Kahani Ghar Ghar Ki, Sa Re Ga Ma Pa=Saregamapa, Dance India Dance=DID, Office Office, Khichdi, Hum Paanch, Malgudi Days, Jhalak Dikhhla Jaa, MasterChef India=Masterchef, Baal Veer=Baalveer, Pavitra Rishta, Diya Aur Baati Hum, Saath Nibhaana Saathiya=Gopi Bahu, Devon Ke Dev Mahadev=Mahadev, Chandrakanta, Aahat, Nukkad, Savdhaan India, Comedy Circus, Super Dancer, Kundali Bhagya, Yeh Hai Mohabbatein, Ishqbaaaz=Ishqbaaz, Koffee with Karan, India's Got Talent=IGT, Imlie, Ghum Hai Kisikey Pyaar Meiin=Ghum Hai Kisi Ke Pyar Mein, Son Pari, Shaka Laka Boom Boom, Jassi Jaissi Koi Nahin, Dekh Bhai Dekh, Radha Krishn=Radhakrishn
4 Hum Log, Buniyaad, Byomkesh Bakshi, Fauji, Circus, Bharat Ek Khoj, Vikram Aur Betaal=Vikram Betal, Yeh Jo Hai Zindagi, Shrimaan Shrimati, Alif Laila, The Great Indian Laughter Challenge=Laughter Challenge, Lapataganj, FIR, Left Right Left, Dill Mill Gayye, Jodha Akbar, Jhansi Ki Rani, Chanakya, Surabhi, Boogie Woogie, Antakshari, Hip Hip Hurray, Remix, Karishma Ka Karishma, Zee Horror Show=Horror Show, Shree Krishna=Shri Krishna, Tu Tu Main Main, Uttaran, Bidaai, Na Aana Is Des Laado, Satyamev Jayate, Sach Ka Saamna, Tenali Rama, Udaan, Kasamh Se, Bade Achhe Lagte Hain, Zabaan Sambhalke, Flop Show, Wagle Ki Duniya, Hitler Didi, Iss Pyaar Ko Kya Naam Doon=IPKKND, Jeena Isi Ka Naam Hai, Maharana Pratap, Khulja Sim Sim, Bournvita Quiz Contest=BQC, India's Best Dancer, Lock Upp, Happu Ki Ultan Paltan, Aap Ki Adalat
5 Tamas, Mungerilal Ke Haseen Sapne, Karamchand, Rajani, Tipu Sultan=The Sword of Tipu Sultan, Kachchi Dhoop, Dada Dadi Ki Kahaniyan, Talaash, Neem Ka Ped, Mirza Ghalib, Junoon, Shanti, Swabhimaan, Tara, Banegi Apni Baat, Saaya, Raja Aur Rancho, Superhit Muqabla, Philips Top Ten=Top Ten, Captain Vyom, Space City Sigma, Indradhanush, Potli Baba Ki, Ek Do Teen Char, Just Mohabbat, Astitva, Saans, Hasratein, Reporter, Closeup Antakshari, Krishi Darshan, Chitrahaar, Turning Point, Ados Pados, Kab Tak Pukaroon, Lohit Kinare, Tehkikaat, Suraag, Kile Ka Rahasya, Powder, Ji Mantriji, Movers and Shakers, Rangoli, Vikraal Aur Gabraal=Ssshhh Koi Hai, Gutur Gu, Yes Boss, Filmi Chakkar
? gayak | Name a playback singer in Hindi films | हिंदी फ़िल्मों का कोई पार्श्व गायक या गायिका बताओ | p
1 Arijit Singh, Lata Mangeshkar, Kishore Kumar, Mohammed Rafi, Sonu Nigam, Shreya Ghoshal
2 Asha Bhosle, Kumar Sanu, Udit Narayan, Alka Yagnik, Neha Kakkar, Atif Aslam, Mukesh, KK=Krishnakumar Kunnath, Shaan, Sunidhi Chauhan, Jubin Nautiyal, Badshah, Mohit Chauhan, Armaan Malik
3 AR Rahman, Rahat Fateh Ali Khan, Himesh Reshammiya, Sukhwinder Singh, Kailash Kher, Manna Dey, Anuradha Paudwal, Kavita Krishnamurthy=Kavita Krishnamurti, Abhijeet Bhattacharya, Shankar Mahadevan, Mika Singh, Hariharan, Daler Mehndi, Yo Yo Honey Singh=Honey Singh, SP Balasubrahmanyam=SPB=SP Balasubramaniam, Hemant Kumar, Vishal Dadlani, Darshan Raval, Tulsi Kumar, Lucky Ali, Diljit Dosanjh, Benny Dayal, Amit Trivedi, Vishal Mishra, Javed Ali, Sachin-Jigar=Sachin Sanghvi, B Praak, Kanika Kapoor, Jasleen Royal, Geeta Dutt, Mahendra Kapoor, Usha Uthup, Bappi Lahiri, RD Burman=Pancham Da, Monali Thakur, Palak Muchhal, Adnan Sami, Ankit Tiwari, Papon, Dhvani Bhanushali
4 KJ Yesudas=Yesudas, Talat Mahmood, Shamshad Begum, Suraiya, Noor Jehan=Noorjehan, KL Saigal=Kundan Lal Saigal, Jagjit Singh, Suresh Wadkar, Nitin Mukesh, Amit Kumar, Sadhana Sargam, Hema Sardesai, Vinod Rathod, Roop Kumar Rathod, Mahalaxmi Iyer, Shilpa Rao, Neeti Mohan, Rekha Bhardwaj, Shalmali Kholgade, KS Chithra=Chitra, Suman Kalyanpur, Jaspinder Narula, Shafqat Amanat Ali, Vasundhara Das, Kunal Ganjawala, Babul Supriyo, Sapna Mukherjee, Bhupinder Singh, Ila Arun, Pankaj Udhas, Remo Fernandes, Naresh Iyer, Clinton Cerejo, Nakash Aziz, Harshdeep Kaur, Jonita Gandhi, Asees Kaur, Sachet Tandon, Akhil Sachdeva, Altamash Faridi, Richa Sharma, Shubha Mudgal, Shailendra Singh, Kavita Seth, Swanand Kirkire, Piyush Mishra, Sona Mohapatra, Mohammed Aziz, Shabbir Kumar, Alisha Chinai, Romy, Stebin Ben, Farhan Akhtar
5 Pankaj Mullick, Kanan Devi, Amirbai Karnataki, Zohrabai Ambalewali, Rajkumari Dubey=Rajkumari, GM Durrani, SD Burman, Subir Sen, Dwijen Mukherjee, Mubarak Begum, Sudha Malhotra, Usha Mangeshkar, Usha Khanna, Hemlata, Aarti Mukherji, Sulakshana Pandit, Vani Jairam, Preeti Sagar, Runa Laila, Nazia Hassan, Salma Agha, Sharon Prabhakar, Kanchan, Vijay Benedict, Anwar, Manhar Udhas, Chandrani Mukherjee, Parveen Sultana, Bhimsen Joshi, Shobha Gurtu, Khan Mastana, CH Atma, Chitalkar=C Ramchandra, Surendra, Ghulam Ali, Kavita Paudwal, Chandan Dass, Poornima=Sushma Shrestha, Suzanne D'Mello, Dominique Cerejo, Madhushree, Bela Shende, Labh Janjua, Bombay Jayashri, Rashid Khan, Ash King, Raghubir Yadav
? sangeetkar | Name a music director of Hindi films | हिंदी फ़िल्मों का कोई संगीतकार बताओ | p
1 AR Rahman, Pritam, RD Burman=Pancham Da=Rahul Dev Burman, Himesh Reshammiya
2 Laxmikant-Pyarelal=Laxmikant Pyarelal, Bappi Lahiri, Vishal-Shekhar=Vishal Shekhar, Shankar-Ehsaan-Loy=Shankar Ehsaan Loy, Anu Malik, SD Burman=Sachin Dev Burman, Amit Trivedi, Sachin-Jigar=Sachin Jigar, Nadeem-Shravan=Nadeem Shravan, Mithoon, Anirudh Ravichander
3 Jatin-Lalit=Jatin Lalit, Kalyanji-Anandji=Kalyanji Anandji, Shankar-Jaikishan=Shankar Jaikishan, Salim-Sulaiman=Salim Sulaiman, Sajid-Wajid=Sajid Wajid, OP Nayyar, Naushad, Vishal Bhardwaj, Ajay-Atul=Ajay Atul, Anand-Milind=Anand Milind, Ismail Darbar, Madan Mohan, Khayyam, Rajesh Roshan, Ilaiyaraaja=Ilayaraja, Tanishk Bagchi, Shiv-Hari=Shiv Hari, Meet Bros, Amaal Mallik, Sandesh Shandilya, Vishal Mishra, Ravi, Devi Sri Prasad=DSP
4 Salil Chowdhury, Hemant Kumar, Roshan, Usha Khanna, C Ramchandra, MM Kreem=MM Keeravani=Keeravani, Sneha Khanwalkar, Raamlaxman=Ram Laxman, Anand Raaj Anand, Viju Shah, Chitragupt=Chitragupta, Harris Jayaraj, Ram Sampath, Clinton Cerejo, Santosh Narayanan, Shashwat Sachdev, Nikhil-Vinay=Nikhil Vinay, Sanjeev-Darshan=Sanjeev Darshan, Uttam Singh, Hridaynath Mangeshkar, Jeet Gannguli=Jeet Ganguly, Ankit Tiwari, Adnan Sami, Shantanu Moitra, Dabboo Malik, Sandeep Chowta, Lesle Lewis, Karan Kulkarni, Krsna Solo, Sachet-Parampara=Sachet Parampara, Raju Singh, Dilip Sen Sameer Sen=Dilip Sen-Sameer Sen, Ranjit Barot
5 Ghulam Haider, Anil Biswas, Khemchand Prakash, Pankaj Mullick, RC Boral, Saraswati Devi, Husnlal-Bhagatram=Husnlal Bhagatram, Vasant Desai, Sardar Malik, N Dutta=Datta Naik, GS Kohli, Jaidev, Sajjad Hussain, Hansraj Behl, Ghulam Mohammed, Sudhir Phadke, SN Tripathi, Avinash Vyas, Bulo C Rani, Shyam Sunder, Vinod, Kanu Roy, Sapan Chakraborty, Sapan-Jagmohan=Sapan Jagmohan, Sonik-Omi=Sonik Omi, Ravindra Jain, Vanraj Bhatia, Raghunath Seth, Ajit Varman, Bhupen Hazarika, Zakir Hussain, Bhaskar Chandavarkar, Jugal Kishore, Aadesh Shrivastava, Rajat Dholakia, Louis Banks, Piyush Mishra, Ravi Shankar, Snehal Bhatkar, Dattaram, Ali Akbar Khan
? cartoon | Name an Indian comic or cartoon character | कोई भारतीय कॉमिक या कार्टून किरदार बताओ
1 Chhota Bheem=Chota Bheem, Motu Patlu=Motu=Patlu, Chacha Chaudhary, Shaktimaan
2 Little Singham, Roll No 21=Kris=Roll Number 21, Suppandi, Shikari Shambu, Nagraj=Nagaraj, Super Commando Dhruva=Dhruva, Tenali Raman=Tenali Rama, Bal Ganesh, Chutki, Raju, Hanuman=Bal Hanuman, Birbal=Akbar Birbal, Sabu, Krishna=Little Krishna
3 Mighty Raju, Rudra, Shiva, Doga, Tinkle's Tantri=Tantri the Mantri=Tantri, Kalia=Kalia the Crow=Kalia Pahalwan, Billoo=Billu, Pinki, Jaggu=Jaggu bandar, Dholu Bholu=Dholu=Bholu, Honey Bunny=Honey Bunny Ka Jholmaal, Common Man=RK Laxman's Common Man, Guru Aur Bhole=Guru=Bhole, Fukrey Boyzzz=Fukrey Boys, Amul Girl=Amul ki ladki, Shaikh Chilli=Sheikh Chilli, Gopal Bhar=Gopal Bhand, Selfie With Bajrangi, Golmaal Jr=Golmaal Junior, Vikram Betaal=Vikram Aur Betaal, Pakdam Pakdai=Don Dodo, Kitto=Kicko, Inspector Chingum=Chingum, Ghasitaram, Dr Jhatka
4 Bankelal, Parmanu, Bhokal, Tiranga, Inspector Steel, Raman, Shrimatiji, Detective Moochhwala=Moochhwala, Fauladi Singh, Bahadur, Lambu Motu=Lambu-Motu, Rajan Iqbal=Rajan-Iqbal, Ghatotkach=Ghatotkacha, ViR The Robot Boy=Vir the Robot Boy=Vir, Kumbh Karan=Kumbhkaran, Super Bheem, Raka, Ramu and Shamu, Nonte Phonte=Nonte, Handa Bhonda, Batul the Great=Bantul the Great=Bantul, Feluda, Mayavi, Boban and Molly=Bobanum Moliyum, Defective Detectives, Nasruddin Hodja=Mulla Nasruddin, Kirmada, Mausi=Tuntun Mausi, Indumati, John the Don, Kaakdi Pehalwan
5 Kobi=Bhediya, Shakti, Anthony, Chandika, Bhujang, Gamraj, Fighter Toads, Yoddha, Dabbuji=Dabbu ji, Cheeku=Chiku, Mooshik, Chimpu, Dimdima, Kapish, Crookbond, Angaara, Tausi, Jambu, Mahabali Shaka, Manglu Madari, Gardhab Das, Meow, Appu=Appu and Pappu, Pappu, Chachaji, Luttapi, Kuttoosan, Dakini, Ek Chidiya=Ek Anek, Butterfingers, Chaman Charlie, Tamraj Kilvish=Kilvish
? olympic | Name an Indian who won an individual Olympic medal, mixed pairs count too | ओलंपिक में व्यक्तिगत या मिक्स्ड जोड़ी का मेडल जीतने वाला कोई भारतीय बताओ | p
1 Neeraj Chopra=Chopra, PV Sindhu=Sindhu=Pusarla Venkata Sindhu, Mary Kom=MC Mary Kom=Mangte Chungneijang Mary Kom, Abhinav Bindra=Bindra
2 Saina Nehwal=Nehwal, Manu Bhaker=Bhaker, Sushil Kumar=Sushil, Mirabai Chanu=Chanu=Saikhom Mirabai Chanu, Bajrang Punia=Punia
3 Sakshi Malik=Malik, Vijender Singh=Vijender, Yogeshwar Dutt=Dutt, Leander Paes=Paes, Ravi Kumar Dahiya=Ravi Dahiya=Dahiya, Gagan Narang=Narang
4 Karnam Malleswari, Lovlina Borgohain, Rajyavardhan Singh Rathore, Aman Sehrawat, Swapnil Kusale, Sarabjot Singh
5 KD Jadhav=Khashaba Jadhav, Vijay Kumar, Norman Pritchard
? lekhak | Name an Indian writer or poet, in any language | कोई भारतीय लेखक या कवि बताओ, किसी भी भाषा का | p
1 Rabindranath Tagore=Tagore, Munshi Premchand=Premchand, Chetan Bhagat, Ruskin Bond, Kabir=Kabir Das
2 Tulsidas, RK Narayan, Harivansh Rai Bachchan, Mirza Ghalib=Ghalib, Arundhati Roy, Sudha Murty=Sudha Murthy, Kalidas=Kalidasa, Valmiki, Gulzar, Amish Tripathi=Amish, Mahadevi Verma=Mahadevi Varma, Salman Rushdie, Shashi Tharoor, Javed Akhtar, Rahim=Rahim Das, Surdas
3 Ramdhari Singh Dinkar=Dinkar, Jaishankar Prasad, Suryakant Tripathi Nirala=Nirala, Subhadra Kumari Chauhan, Sumitranandan Pant, Maithili Sharan Gupt, Jhumpa Lahiri, Vikram Seth, Khushwant Singh, Kumar Vishwas, Rahat Indori, Amrita Pritam, Bankim Chandra Chattopadhyay=Bankim Chandra Chatterjee, Sarat Chandra Chattopadhyay=Sharat Chandra, Mirabai=Meera Bai=Meerabai, Vyasa=Ved Vyas, Durjoy Datta, Ravinder Singh, Devdutt Pattanaik, Mulk Raj Anand, Satyajit Ray, Thiruvalluvar, Ashwin Sanghi, Sarojini Naidu, Amir Khusro=Amir Khusrau, Allama Iqbal=Muhammad Iqbal, Saadat Hasan Manto=Manto, Kiran Desai, Harishankar Parsai, Subramania Bharati=Bharathiyar, Vivekananda, Sahir Ludhianvi, Kaifi Azmi, Banabhatta, Twinkle Khanna, Preeti Shenoy
4 Amitav Ghosh, Mahasweta Devi, Ismat Chughtai, Bhisham Sahni, Phanishwar Nath Renu=Renu, Dharamvir Bharati, Krishna Sobti, Mannu Bhandari, Agyeya=Ajneya, Nagarjun, Kamleshwar, Mohan Rakesh, Girish Karnad, UR Ananthamurthy, Kuvempu, Vaikom Muhammad Basheer=Basheer, MT Vasudevan Nair=MT, Kamala Das=Kamala Surayya, Anita Desai, Rohinton Mistry, Aravind Adiga, Geetanjali Shree, Perumal Murugan, Shivani, Bharatendu Harishchandra=Bharatendu, PL Deshpande=Pu La Deshpande, VS Khandekar, Vijay Tendulkar, Narsinh Mehta, Jhaverchand Meghani, Firaq Gorakhpuri=Firaq, Mir Taqi Mir=Mir, Malik Muhammad Jayasi=Jayasi, Bihari=Biharilal, Kazi Nazrul Islam=Nazrul, Sharadindu Bandyopadhyay=Saradindu, Bibhutibhushan Bandyopadhyay=Bibhutibhushan, Sunil Gangopadhyay, Rahul Sankrityayan, Yashpal, Shrilal Shukla, Kashinath Singh, Rahi Masoom Raza, Qurratulain Hyder, Rajinder Singh Bedi, Krishan Chander, Kalki Krishnamurthy=Kalki, Kamban, Tukaram, Dnyaneshwar=Gyaneshwar, Annabhau Sathe, Nissim Ezekiel, AK Ramanujan, Dom Moraes, Manoj Muntashir, Muktibodh=Gajanan Madhav Muktibodh, Raskhan, Banu Mushtaq, SL Bhyrappa, Shiv Khera, Anand Neelakantan, Namdeo Dhasal, Nikita Singh, Savi Sharma, Vinod Kumar Shukla, Bama, Surender Mohan Pathak, Ved Prakash Sharma, Devaki Nandan Khatri=Devakinandan Khatri, Shiv Kumar Batalvi, Jeet Thayil, Manu Joseph, Anuja Chauhan, Ibn-e-Safi=Ibne Safi, Nirmal Verma
5 Gurdial Singh, Nanak Singh, Waris Shah, Bhai Vir Singh=Vir Singh, Lakshminath Bezbaroa=Lakshminath Bezbarua, Indira Goswami=Mamoni Raisom Goswami, Homen Borgohain, Fakir Mohan Senapati, Gopinath Mohanty, Pratibha Ray, Sitakant Mahapatra, Salabega, Sarala Das, OV Vijayan, Thakazhi Sivasankara Pillai=Thakazhi, Kumaran Asan, Vallathol Narayana Menon=Vallathol, Ezhuthachan, S Hareesh, Benyamin, KR Meera, Sri Sri, Gurajada Apparao=Gurajada, Vemana, Nannaya, Tikkana, Viswanatha Satyanarayana, C Narayana Reddy, Pampa, Ranna, Basavanna, Akka Mahadevi, DR Bendre=Bendre, Shivaram Karanth, Masti Venkatesha Iyengar=Masti, Chandrashekhar Kambara, Poornachandra Tejaswi, Jayakanthan, Pudhumaipithan, Ashokamitran, Sujatha, Ilango Adigal, Avvaiyar, Andal, Salma, Pannalal Patel, Umashankar Joshi, Dalpatram, Premanand, KM Munshi, Govardhanram Tripathi, Kaka Kalelkar, Kusumagraj, Bhalchandra Nemade, Bahinabai Chaudhari=Bahinabai, Keshavsut, Vinda Karandikar, Arun Kolatkar, Ranjit Desai, Shivaji Sawant, Daya Pawar, Lal Ded=Lalleshwari, Habba Khatoon, Vidyapati, Bhikhari Thakur, Easterine Kire, Temsula Ao, Mamang Dai, Jibanananda Das, Michael Madhusudan Dutt, Ashapurna Devi, Manik Bandyopadhyay, Tarasankar Bandyopadhyay, Nabaneeta Dev Sen, Shakti Chattopadhyay, Sukumar Ray, Toru Dutt, Begum Rokeya, Omprakash Valmiki, Kunwar Narayan, Kedarnath Singh, Shamsher Bahadur Singh, Raghuvir Sahay, Uday Prakash, Asghar Wajahat, Bhartrihari, Bhasa, Magha, Bharavi, Bhavabhuti, Shudraka, Jayadeva=Jaydev, Kalhana, Bilhana, Dandin, Vishakhadatta, Vishnu Sharma, Somadeva, Raja Rao, Gopalkrishna Adiga, Keki Daruwalla, Jayanta Mahapatra, Meena Kandasamy, Janice Pariat
? vaigyanik | Name an Indian scientist or mathematician, ancient or modern | कोई भारतीय वैज्ञानिक या गणितज्ञ बताओ, प्राचीन या आधुनिक | p
1 APJ Abdul Kalam=Abdul Kalam, CV Raman, Srinivasa Ramanujan=Ramanujan, Aryabhata=Aryabhatta, Homi Bhabha=Homi J Bhabha=Homi Jehangir Bhabha
2 Vikram Sarabhai, Jagadish Chandra Bose=JC Bose, Satyendra Nath Bose=SN Bose, Shakuntala Devi, Kalpana Chawla, Sushruta, Charaka=Charak, Subrahmanyan Chandrasekhar=S Chandrasekhar, Bhaskaracharya=Bhaskara=Bhaskara II, Brahmagupta, Har Gobind Khorana
3 Meghnad Saha, MS Swaminathan, Birbal Sahni, Salim Ali, Varahamihira, Prafulla Chandra Ray=PC Ray, Venkatraman Ramakrishnan=Venki Ramakrishnan, K Sivan, S Somanath, Satish Dhawan, Tessy Thomas, Prasanta Chandra Mahalanobis=PC Mahalanobis, CNR Rao, Jayant Narlikar, Verghese Kurien, Raja Ramanna, M Visvesvaraya=Visvesvaraya, Nambi Narayanan, Kanada, Pingala, Anand Kumar, Ritu Karidhal
4 Shanti Swarup Bhatnagar, Janaki Ammal=EK Janaki Ammal, Yellapragada Subbarow=Subbarao, Madhava of Sangamagrama=Madhava, Nagarjuna, Baudhayana, Panini, Harish-Chandra=Harish Chandra, CR Rao=Calyampudi Radhakrishna Rao, Raj Reddy, Ashoke Sen, Narinder Singh Kapany=Narinder Kapany, Manjul Bhargava, Akshay Venkatesh, Anil Kakodkar, UR Rao=Udupi Ramachandra Rao, G Madhavan Nair, K Radhakrishnan, Kasturirangan=K Kasturirangan, R Chidambaram, Anna Mani, Asima Chatterjee, Kamala Sohonie, Gagandeep Kang, V Narayanan, Anandibai Joshi, D R Kaprekar=Kaprekar, Mahavira, Bhaskara I, Rajeshwari Chatterjee, Vashishtha Narayan Singh, GN Ramachandran, Vijay Bhatkar, Ajay Bhatt, Yash Pal, KS Krishnan, Lalji Singh, M Vanitha=Muthayya Vanitha, VK Saraswat, Abhay Ashtekar, Thanu Padmanabhan=T Padmanabhan, Raghunath Mashelkar=RA Mashelkar, Kiran Mazumdar Shaw
5 Sridhara=Sridharacharya, Nilakantha Somayaji=Nilakantha, Parameshvara, Virasena, Lalla, Jyesthadeva, Aryabhata II, Narayana Pandita, Mahendra Suri, Apastamba, Katyayana, Vagbhata, Jivaka, Upendranath Brahmachari, Panchanan Maheshwari, Ashok Gadgil, Subhash Mukhopadhyay, Sambhu Nath De, Debendra Mohan Bose, Bibha Chowdhuri, Amal Kumar Raychaudhuri=AK Raychaudhuri, ECG Sudarshan=George Sudarshan, Vainu Bappu, Daulat Singh Kothari=DS Kothari, Piara Singh Gill, Shreeram Abhyankar=SS Abhyankar, MS Narasimhan, CS Seshadri, R Balasubramanian, SS Pillai, SR Srinivasa Varadhan=SRS Varadhan, Raman Parimala, Manindra Agrawal, Narendra Karmarkar, Radhanath Sikdar, Ruchi Ram Sahni, Shankar Abaji Bhise, Anil Bhardwaj, Shekhar Mande, Obaid Siddiqi, Pushpa Mittra Bhargava, TR Seshadri, DN Wadia, Rohini Godbole, Aditi Pant, Archana Bhattacharyya, Darshan Ranganathan, Charusita Chakravarty, Komaravolu Chandrasekharan, Ganapathy Baskaran, Deepak Dhar, Jainendra Jain, Atish Dabholkar, Vaidyeswaran Rajaraman, Autar Singh Paintal, Asutosh Mookerjee, Harish Chandra Verma=HC Verma, Mylswamy Annadurai, P Kunhikrishnan, Iravatham Mahadevan, Sipra Guha-Mukherjee
? sportsperson | Name a famous Indian sportsperson | भारत का कोई मशहूर खिलाड़ी बताओ | p
1 Virat Kohli=Kohli, Sachin Tendulkar=Sachin, MS Dhoni=Dhoni, Neeraj Chopra=Neeraj
2 PV Sindhu=Sindhu, Saina Nehwal=Saina, Mary Kom, Abhinav Bindra=Bindra, Milkha Singh=Milkha, Dhyan Chand, Kapil Dev, Sunil Chhetri=Chhetri, Baichung Bhutia=Bhutia
3 Sushil Kumar, Yogeshwar Dutt, Vijender Singh, Sakshi Malik, Bajrang Punia, Mirabai Chanu, Manu Bhaker, Ravi Dahiya, Lovlina Borgohain, Leander Paes, Mahesh Bhupathi, Sania Mirza, Rohan Bopanna, Viswanathan Anand=Anand, Koneru Humpy, Dipa Karmakar, Anju Bobby George, PT Usha, Shiny Wilson, KM Beenamol
4 Prakash Padukone, Pullela Gopichand=Gopichand, Srikanth Kidambi, HS Prannoy, Lakshya Sen, Satwiksairaj Rankireddy, Chirag Shetty, Ashwini Ponnappa, Jwala Gutta, Karnam Malleswari, Kunjarani Devi, Rajyavardhan Rathore, Gagan Narang, Vijay Kumar, Ronjan Sodhi, Mairaj Khan, Anjum Moudgil, Apurvi Chandela, Elavenil Valarivan, Divyansh Panwar, Saurabh Chaudhary, Sarabjot Singh, Swapnil Kusale, Aishwary Tomar
5 Dutee Chand, Hima Das, Dharun Ayyasamy, Muhammed Anas, Amoj Jacob, Jinson Johnson, Avinash Sable, Tajinderpal Toor, Tejaswin Shankar, M Sreeshankar, Jeswin Aldrin, Abdulla Aboobacker, Praveen Chithravel, Annu Rani, Seema Punia, Kamalpreet Kaur, Navjeet Kaur, Sarita Mor, Vinesh Phogat, Babita Phogat, Geeta Phogat, Ritu Phogat, Pooja Dhanda, Divya Kakran, Narsingh Yadav, Amit Panghal, Vikas Krishan, Gaurav Bidhuri, Manish Kaushik, Satish Kumar, Nikhat Zareen, Preeti Pawar
? comedian | Name an Indian stand-up comedian | भारत का कोई स्टैंड-अप कॉमेडियन बताओ | p
1 Kapil Sharma, Vir Das, Zakir Khan, Bhuvan Bam
2 Kenny Sebastian, Abhishek Upmanyu, Kanan Gill, Biswa Kalyan Rath, Rahul Subramanian, Kunal Kamra, Anubhav Singh Bassi, Harsh Gujral, Samay Raina, Aakash Gupta
3 Aditi Mittal, Mallika Dua, Sumukhi Suresh, Nidhi Bisht, Sapan Verma, Varun Grover, Abish Mathew, Nishant Suri, Rahul Dua, Gaurav Kapoor, Vipul Goyal, Karunesh Talwar, Anirban Dasgupta
4 Sorabh Pant, Neville Shah, Atul Khatri, Cyrus Broacha, Raju Srivastava, Sunil Pal, Ahsaan Qureshi, Sugandha Mishra, Bharti Singh, Krushna Abhishek, Sudesh Lehri
5 Papa CJ, Nitin Gupta, Daniel Fernandes, Utsav Chakraborty, Varun Thakur, Kunal Rao, Kaneez Surka, Naveen Richard, Kumar Varun, Gaurav Gupta, Amit Tandon
? chess | Name an Indian chess player | भारत का कोई शतरंज खिलाड़ी बताओ | p
1 Viswanathan Anand=Anand, D Gukesh=Gukesh, R Praggnanandhaa=Praggnanandhaa, Koneru Humpy=Humpy
2 Rameshbabu Vaishali=Vaishali, Nihal Sarin=Nihal, Arjun Erigaisi=Arjun, Vidit Gujrathi=Vidit, Pentala Harikrishna=Harikrishna, Surya Shekhar Ganguly
3 Baskaran Adhiban, SP Sethuraman, Abhijeet Gupta, Karthikeyan Murali, Aravindh Chithambaram, Parimarjan Negi, Sandipan Chanda, Dibyendu Barua, Praveen Thipsay, RB Ramesh
4 Tania Sachdev, Harika Dronavalli, Soumya Swaminathan, Eesha Karavade, Bhakti Kulkarni, Mary Ann Gomes, Padmini Rout, S Vijayalakshmi, Nisha Mohota, Swati Ghate, Kiran Manisha Mohanty, Rucha Pujari
5 Manuel Aaron, Deep Sengupta, Neelotpal Das, Saptarshi Roy, Abhijit Kunte, Sriram Jha, Tejas Bakre, Akshayraj Kore, Magesh Panchanathan, Shyam Sundar, Aditya Mittal, Bharath Subramaniyam, Leon Luke Mendonca, Pranav Venkatesh, Raunak Sadhwani, S L Narayanan, Karthik Venkataraman, Aryan Chopra, Harsha Bharathakoti
? businessperson | Name a famous Indian businessperson | भारत का कोई मशहूर कारोबारी बताओ | p
1 Mukesh Ambani=Ambani, Ratan Tata=Ratan, Gautam Adani=Adani, Narayana Murthy=Murthy
2 Dhirubhai Ambani, Azim Premji=Premji, Anand Mahindra, Kumar Mangalam Birla=Birla, Shiv Nadar, Lakshmi Mittal, Nandan Nilekani
3 Sunil Mittal, Uday Kotak, Adi Godrej, Rahul Bajaj, Kiran Mazumdar Shaw, Falguni Nayar, Vijay Shekhar Sharma, Bhavish Aggarwal, Ritesh Agarwal, Deepinder Goyal, Nithin Kamath, Nikhil Kamath
4 Jamsetji Tata, GD Birla, Walchand Hirachand, Lala Shri Ram, Kasturbhai Lalbhai, Verghese Kurien, Ardeshir Godrej, JRD Tata, Naval Tata, Aditya Birla, Anil Ambani, Anil Agarwal, Savitri Jindal, Dilip Shanghvi, Cyrus Poonawalla, Adar Poonawalla, Yusuf Hamied
5 Baba Kalyani, AM Naik, KV Kamath, Deepak Parekh, Aditya Puri, Chanda Kochhar, Arundhati Bhattacharya, Shikha Sharma, Rajnish Kumar, Keki Mistry, Ajay Piramal, Sanjiv Goenka, RP Goenka, Nusli Wadia, Anu Aga, Harsh Mariwala
? mountaineer | Name an Indian mountaineer | भारत का कोई पर्वतारोही बताओ | p
1 Tenzing Norgay=Tenzing, Bachendri Pal, Arunima Sinha, Santosh Yadav
2 Nawang Gombu, Harish Kapadia, HPS Ahluwalia, Anshu Jamsenpa, Premlata Agrawal, Balwant Sandhu
3 Dicky Dolma, Love Raj Singh Dharmshaktu, Bhim Chand, Arjun Vajpai, Poorna Malavath, Tashi Malik, Nungshi Malik
4 Colonel Ajit Dutt, Brigadier Gyan Singh, Sonam Palzor, Anjali Kulkarni
5 Debasish Biswas, Satyarup Siddhanta, Akke Rahman, Suman Dubey, Chhewang Nima
? youtuber | Name an Indian YouTuber | भारत का कोई यूट्यूबर बताओ | p
1 Bhuvan Bam, CarryMinati, Amit Bhadana, Ashish Chanchlani
2 Dhruv Rathee, Sandeep Maheshwari, Technical Guruji, Triggered Insaan, Harsh Beniwal, MostlySane=Prajakta Koli, Tanmay Bhat
3 Round2Hell, Flying Beast, Mumbiker Nikhil, Saiman Says, Slayy Point, Elvish Yadav, Angry Prash, Himeesh Madaan, BeerBiceps=Ranveer Allahbadia
4 Think School, Warikoo, Labour Law Advisor, Study IQ, Khan Sir, Physics Wallah, Gareeb Scientist, Varun Mayya, Ishan Sharma
5 Abhishek Malhan, Komal Pandey, Sejal Kumar, Scherezade Shroff, Shruti Arjun Anand

`;
