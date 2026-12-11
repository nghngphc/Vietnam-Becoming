import type { World } from './types';

/**
 * The six Ideal Worlds.
 *
 * VERIFIED fields (stories, stats, people, fact) cite report pages via `src`.
 * SPECULATIVE fields (imagine, visions, becoming, pledge) are campaign copy — a vision of
 * 2030, not a prediction — and are subject to British Council brand and editorial approval.
 *
 * Quotes: `en` is verbatim from the report (… marks an omission). `vi` is a working
 * translation; the speaker's original Vietnamese wording should be sourced before launch.
 */
export const worlds: World[] = [
  {
    id: 'heritage',
    n: 1,
    color: '#FF8200',
    ink: '#23085A',
    title: { en: 'A world where heritage has a future', vi: 'Nơi di sản có tương lai' },
    short: { en: 'Heritage has a future', vi: 'Di sản có tương lai' },
    imagine: {
      en: 'What if the next generation didn’t just inherit Vietnamese culture — but remixed it?',
      vi: 'Sẽ thế nào nếu thế hệ sau không chỉ kế thừa văn hoá Việt — mà còn phối lại nó theo cách của mình?',
    },
    imagineSub: {
      en: 'Not kept behind glass. Kept in use.',
      vi: 'Không cất sau tủ kính. Mà đem ra dùng.',
    },
    visions: [
      {
        en: 'A Hmong melody opens the festival’s main stage. Nobody calls it “traditional music”. They call it the headliner.',
        vi: 'Một làn điệu H’Mông mở màn sân khấu chính. Không ai gọi đó là “nhạc dân tộc”. Người ta gọi đó là tiết mục đinh.',
      },
      {
        en: 'A design student learns a dye recipe from her grandmother — and credits her on the label.',
        vi: 'Một sinh viên thiết kế học công thức nhuộm từ bà — và ghi tên bà lên nhãn sản phẩm.',
      },
      {
        en: 'A black-and-white film from the 1960s sells out a Friday night. Most of the audience is under 25.',
        vi: 'Một bộ phim đen trắng từ thập niên 1960 cháy vé tối thứ Sáu. Phần lớn khán giả chưa đến 25 tuổi.',
      },
    ],
    happeningLead: {
      en: 'Vietnamese artists are already taking old forms somewhere new — and taking audiences with them.',
      vi: 'Nghệ sĩ Việt đang đưa những hình thức xưa đến những nơi mới — và đưa cả khán giả đi cùng.',
    },
    stories: [
      {
        title: { en: 'Hmong voices at a Glasgow sound festival', vi: 'Tiếng hát H’Mông tại một liên hoan âm thanh ở Glasgow' },
        body: {
          en: 'Composer Quoc Trung performed for the first time at the Sonica Music and Sound Festival. With Scottish producer Cryptic, The Field of Heritage gave UK audiences Ha Noi, the Highlands and ethnic Hmong singers in one evening.',
          vi: 'Nhạc sĩ Quốc Trung lần đầu biểu diễn tại Liên hoan Âm nhạc và Âm thanh Sonica. Cùng nhà sản xuất Cryptic của Scotland, The Field of Heritage mang đến cho khán giả Anh cả Hà Nội, vùng cao và các giọng ca H’Mông trong một buổi tối.',
        },
        projects: ['field-of-heritage'],
        photo: 'quoc-trung-sonica',
        caption: { en: 'Quoc Trung at Sonica, Glasgow', vi: 'Quốc Trung tại Sonica, Glasgow' },
        src: [12, 16],
      },
      {
        title: { en: 'Tree wax, resin and dye at London Design Festival', vi: 'Sáp cây, nhựa cây và thuốc nhuộm tại London Design Festival' },
        body: {
          en: 'Ha Noi fashion brand Kilomet109 and London’s Wax Atelier showed new designs drawn from the handicraft products and methods of Vietnamese ethnic minorities.',
          vi: 'Thương hiệu thời trang Kilomet109 của Hà Nội và Wax Atelier của London giới thiệu những thiết kế mới, phát triển từ sản phẩm và kỹ thuật thủ công của các dân tộc thiểu số Việt Nam.',
        },
        projects: ['land-water-heaven'],
        src: [13, 16],
      },
      {
        title: { en: 'Five classic films, 42 nights out', vi: 'Năm bộ phim kinh điển, 42 buổi chiếu' },
        body: {
          en: 'Star Nhà Ease took five classic Vietnamese black-and-white films to cinemas and arts centres in London, Birmingham, Liverpool and other cities in England and Northern Ireland — each with a discussion.',
          vi: 'Star Nhà Ease đưa năm bộ phim đen trắng kinh điển của Việt Nam đến các rạp và trung tâm nghệ thuật ở London, Birmingham, Liverpool cùng nhiều thành phố khác tại Anh và Bắc Ireland — buổi nào cũng kèm thảo luận.',
        },
        projects: ['star-nha-ease'],
        src: [16],
      },
      {
        title: { en: 'An indigenous jazz group opens Glasgow Jazz Festival', vi: 'Một nhóm jazz bản địa mở màn Glasgow Jazz Festival' },
        body: {
          en: 'Đàn Đó and saxophonist Quyen Thien Dac played with Scottish jazz artists in three cities in Scotland, including the festival’s opening night.',
          vi: 'Đàn Đó và nghệ sĩ saxophone Quyền Thiện Đắc biểu diễn cùng các nghệ sĩ jazz Scotland tại ba thành phố, trong đó có đêm khai mạc liên hoan.',
        },
        projects: ['dan-do-jazz'],
        photo: 'jazz-scotland',
        caption: { en: 'Performance exchange in Scotland', vi: 'Chương trình giao lưu biểu diễn tại Scotland' },
        src: [16],
      },
      {
        title: { en: 'An archive kept by its own community', vi: 'Một kho lưu trữ do chính cộng đồng gìn giữ' },
        body: {
          en: 'Lưu Chữ and Hackney Archives completed research on Vietnamese cultural archiving practices in London, connecting with the Vietnamese community living in the UK.',
          vi: 'Lưu Chữ và Hackney Archives hoàn thành nghiên cứu về thực hành lưu trữ văn hoá Việt tại London, kết nối với cộng đồng người Việt đang sống tại Vương quốc Anh.',
        },
        projects: ['luu-chu-hackney'],
        src: [16],
      },
    ],
    stats: [
      { value: 42, label: { en: 'screening and discussion events for classic Vietnamese cinema in the UK', vi: 'buổi chiếu và thảo luận về điện ảnh kinh điển Việt Nam tại Anh' }, evidence: 'output', src: 16, viz: 'dots' },
      { value: 5, label: { en: 'classic black-and-white films reintroduced to new audiences', vi: 'bộ phim đen trắng kinh điển đến với khán giả mới' }, evidence: 'output', src: 16 },
      { value: 3, label: { en: 'cities in Scotland heard Đàn Đó and Quyen Thien Dac', vi: 'thành phố ở Scotland đã nghe Đàn Đó và Quyền Thiện Đắc' }, evidence: 'activity', src: 16 },
      { value: 13, label: { en: 'UK/Viet Nam Season legacy projects continued in 2024–25', vi: 'dự án tiếp nối Mùa Anh Quốc–Việt Nam trong năm 2024–25' }, evidence: 'activity', src: 4 },
    ],
    statsNote: {
      en: 'These are counts of what was made and shown. The report does not measure long-term change in how heritage is valued.',
      vi: 'Đây là số liệu về những gì đã được thực hiện và trình diễn. Báo cáo không đo lường thay đổi dài hạn trong cách di sản được nhìn nhận.',
    },
    people: [
      {
        name: 'Cathie Boyd',
        role: { en: 'Artistic Director, Cryptic / Sonica, UK — on working with composer Quoc Trung', vi: 'Giám đốc Nghệ thuật, Cryptic / Sonica, Vương quốc Anh — về hợp tác với nhạc sĩ Quốc Trung' },
        quote: {
          en: 'UK audiences were introduced to Quoc Trung’s brilliant music and were given a cultural context to Viet Nam, introducing not only Ha Noi but the beautiful Highlands and the ethnic Hmong singers.',
          vi: 'Khán giả Anh được giới thiệu âm nhạc xuất sắc của Quốc Trung cùng bối cảnh văn hoá Việt Nam — không chỉ Hà Nội mà cả vùng cao tươi đẹp và những giọng ca người H’Mông.',
        },
        photo: 'cathie-boyd',
        src: 12,
      },
      {
        name: 'Lola Lely',
        role: { en: 'Founder, Wax Atelier, UK — on collaborating with Ha Noi-based Kilomet109', vi: 'Nhà sáng lập Wax Atelier, Vương quốc Anh — về hợp tác với Kilomet109 tại Hà Nội' },
        quote: {
          en: 'By focusing on sustainable, local tree-derived materials like wax, resins, and dyes, the project emphasises the importance of environmentally conscious design, which will continue to shape future work within these creative communities.',
          vi: 'Bằng việc tập trung vào các vật liệu bền vững có nguồn gốc từ cây bản địa như sáp, nhựa và thuốc nhuộm, dự án nhấn mạnh tầm quan trọng của thiết kế có ý thức về môi trường — điều sẽ tiếp tục định hình công việc sắp tới của các cộng đồng sáng tạo này.',
        },
        photo: 'lola-lely',
        src: 13,
      },
      {
        name: 'Thao Vu',
        role: { en: 'Founder and designer, Kilomet109, Ha Noi', vi: 'Nhà sáng lập và nhà thiết kế, Kilomet109, Hà Nội' },
        quote: {
          en: 'In each step, we use traditional tools and follow age-old methods. We plant everything ourselves: hemp, cotton, indigo.',
          vi: 'Ở mỗi công đoạn, chúng tôi dùng công cụ truyền thống và làm theo những phương pháp lâu đời. Chúng tôi tự trồng mọi thứ: lanh, bông, chàm.',
        },
        src: 13,
        ext: { pub: 'The Slowdown', date: '21 Nov 2020', url: 'https://www.slowdown.media/article/how-kilomet-is-preserving-vietnam-rich-fashion-and-textile-heritage' },
      },
      {
        name: 'Lê Quốc Huy',
        role: { en: 'Graphic designer and founder, Lưu Chữ typography collective — on documenting old shop signage', vi: 'Nhà thiết kế đồ hoạ, người sáng lập nhóm Lưu Chữ — về việc ghi lại những biển hiệu cũ' },
        quote: {
          en: 'The sign writers and the families knew the story behind these signs, how they were created. These stories made it easier to understand, connecting with what we saw in books too.',
          vi: 'Những người kẻ biển và các gia đình biết câu chuyện phía sau những tấm biển này, biết chúng được làm ra thế nào. Những câu chuyện ấy giúp chúng tôi dễ hiểu hơn, và kết nối với cả những gì chúng tôi thấy trong sách.',
        },
        src: 16,
        ext: { pub: 'Disegno Journal', date: '16 Dec 2024', url: 'https://disegnojournal.com/newsfeed/the-past-is-the-future-vietnamese-typography' },
      },
      {
        name: 'Nguyen Duc Minh',
        role: { en: 'Musician and instrument maker, Đàn Đó, Ha Noi', vi: 'Nhạc sĩ, người chế tác nhạc cụ, nhóm Đàn Đó, Hà Nội' },
        quote: {
          en: 'It might be simple bamboo, but adopting an artistic perspective brings out the captivating life within it.',
          vi: 'Có thể chỉ là cây tre giản dị, nhưng khi nhìn bằng con mắt nghệ thuật, sức sống cuốn hút bên trong nó sẽ hiện ra.',
        },
        src: 16,
        ext: { pub: 'VOV World', date: '19 Jan 2024', url: 'https://vovworld.vn/sunday-show/dan-do-when-a-single-bamboo-tube-plays-a-whole-symphony-2104798.vov5' },
      },
      {
        name: 'Quyen Thien Dac',
        role: { en: 'Jazz saxophonist — on playing with Đàn Đó', vi: 'Nghệ sĩ saxophone jazz — về việc chơi nhạc cùng Đàn Đó' },
        quote: {
          en: 'As a Vietnamese, I love to play jazz music in the Vietnamese style and language. My wish is to create a Vietnamese jazz genre.',
          vi: 'Là người Việt Nam, tôi thích chơi nhạc jazz theo phong cách và ngôn ngữ Việt Nam. Mong muốn của tôi là tạo nên một dòng jazz Việt Nam.',
        },
        src: 16,
        ext: { pub: 'VOV World', date: '19 Jan 2024', url: 'https://vovworld.vn/sunday-show/dan-do-when-a-single-bamboo-tube-plays-a-whole-symphony-2104798.vov5' },
      },
      {
        name: 'Quoc Trung',
        role: {
          en: 'Composer and producer who performed at Sonica Glasgow. No published quote from him could be retrieved for this demo — an interview gap to close before launch.',
          vi: 'Nhạc sĩ, nhà sản xuất âm nhạc đã biểu diễn tại Sonica Glasgow. Chưa tìm được trích dẫn đã công bố của anh cho bản demo này — cần phỏng vấn bổ sung trước khi ra mắt.',
        },
        src: 12,
      },
    ],
    becoming: {
      en: 'We’re becoming a Vietnam where tradition is a material to make with — not only a memory to keep.',
      vi: 'Chúng ta đang trở thành một Việt Nam nơi truyền thống là chất liệu để sáng tạo — chứ không chỉ là ký ức để gìn giữ.',
    },
    pledge: {
      en: 'By 2030, I want to live in a Vietnam where heritage is not something we simply inherit, but something we continue to create.',
      vi: 'Đến năm 2030, tôi muốn sống trong một Việt Nam nơi di sản không chỉ để thừa hưởng, mà để tiếp tục sáng tạo.',
    },
    fact: {
      en: 'Already happening: five classic Vietnamese films screened at 42 events across the UK in 2024–25.',
      vi: 'Đang diễn ra: năm bộ phim kinh điển Việt Nam được trình chiếu tại 42 sự kiện trên khắp nước Anh trong năm 2024–25.',
    },
    factSrc: 16,
    motion: {
      en: 'Weave → form. A field of nested, woven squares relaxes into contemporary shapes and back: the pattern is never replaced, only re-made.',
      vi: 'Dệt → hình. Những ô vuông lồng nhau như thớ dệt giãn dần thành hình khối đương đại rồi trở lại: hoa văn không bị thay thế, chỉ được làm mới.',
    },
    rationale: {
      en: 'Five separate arts projects share one pattern the report never names: each takes an inherited form (Hmong song, ethnic-minority craft, 1960s cinema, indigenous instruments, a community archive) and puts it into contemporary circulation.',
      vi: 'Năm dự án nghệ thuật riêng rẽ có chung một mô thức mà báo cáo không gọi tên: mỗi dự án lấy một hình thức được trao truyền (dân ca H’Mông, thủ công của đồng bào thiểu số, điện ảnh thập niên 1960, nhạc cụ bản địa, kho lưu trữ cộng đồng) và đưa nó vào đời sống đương đại.',
    },
  },

  {
    id: 'together',
    n: 2,
    color: '#FF00C8',
    ink: '#23085A',
    title: { en: 'A world where cultures create together', vi: 'Nơi các nền văn hoá cùng sáng tạo' },
    short: { en: 'Cultures create together', vi: 'Văn hoá cùng sáng tạo' },
    imagine: {
      en: 'Some ideas only exist because two cities met.',
      vi: 'Có những ý tưởng chỉ ra đời vì hai thành phố đã gặp nhau.',
    },
    imagineSub: {
      en: 'What if Ha Noi and Sheffield were the same music scene?',
      vi: 'Sẽ thế nào nếu Hà Nội và Sheffield là chung một cộng đồng âm nhạc?',
    },
    visions: [
      {
        en: 'A band from Ha Noi and a band from Sheffield release one record. Neither city can say whose sound it is.',
        vi: 'Một ban nhạc Hà Nội và một ban nhạc Sheffield ra chung một đĩa nhạc. Không thành phố nào nói được đó là âm thanh của ai.',
      },
      {
        en: 'A riverside playground is designed by the children who use it — with a studio on the other side of the world.',
        vi: 'Một sân chơi ven sông do chính những đứa trẻ chơi ở đó thiết kế — cùng một studio ở bên kia địa cầu.',
      },
      {
        en: 'A festival director in Da Nang texts her counterpart in Edinburgh: “Your turn to visit.”',
        vi: 'Một giám đốc liên hoan ở Đà Nẵng nhắn cho đồng nghiệp ở Edinburgh: “Đến lượt bạn sang chơi rồi.”',
      },
    ],
    happeningLead: {
      en: 'Across music, theatre, photography and play, people in both countries are making work neither could make alone.',
      vi: 'Từ âm nhạc, sân khấu, nhiếp ảnh đến sân chơi, con người ở hai đất nước đang làm ra những điều mà một bên không thể tự làm.',
    },
    stories: [
      {
        title: { en: 'Cities in Sync: Ha Noi × Sheffield', vi: 'Cities in Sync: Hà Nội × Sheffield' },
        body: {
          en: 'Ha Noi Rock City and Sensoria Festival brought young Vietnamese experimental musicians to workshop and perform in Sheffield — and linked two music communities facing the same challenges thousands of miles apart.',
          vi: 'Ha Noi Rock City và Liên hoan Sensoria đưa các nghệ sĩ nhạc thể nghiệm trẻ Việt Nam đến tập huấn và biểu diễn tại Sheffield — kết nối hai cộng đồng âm nhạc có chung thách thức dù cách nhau hàng nghìn dặm.',
        },
        projects: ['cities-in-sync'],
        src: [13, 16],
      },
      {
        title: { en: 'A playground that looks up', vi: 'Một sân chơi biết ngước nhìn lên' },
        body: {
          en: 'Ha Noi’s Think Playgrounds and Northern Ireland’s Nerve Centre ran a STEAM programme for children — interactive activities for over 500 participants, raising interest in environmental issues.',
          vi: 'Think Playgrounds (Hà Nội) và Nerve Centre (Bắc Ireland) triển khai chương trình STEAM cho trẻ em — các hoạt động tương tác cho hơn 500 người tham gia, khơi dậy sự quan tâm tới môi trường.',
        },
        projects: ['our-place-in-space'],
        photo: 'our-place-in-space',
        caption: { en: 'Audience at Our Place in Space', vi: 'Khán giả tại sự kiện Our Place in Space' },
        src: [10, 15],
      },
      {
        title: { en: 'A Scottish band, 20,000 people, four cities', vi: 'Một ban nhạc Scotland, 20.000 khán giả, bốn thành phố' },
        body: {
          en: 'The Big Day played Hozo International Music Festival in Ho Chi Minh City to an audience of 20,000, then toured to Da Lat, Da Nang and Ha Noi.',
          vi: 'The Big Day biểu diễn tại Liên hoan Âm nhạc Quốc tế Hozo ở TP. Hồ Chí Minh trước 20.000 khán giả, rồi lưu diễn tới Đà Lạt, Đà Nẵng và Hà Nội.',
        },
        projects: ['big-day-hozo'],
        photo: 'big-day-hozo',
        caption: { en: 'The Big Day at Hozo, Ho Chi Minh City', vi: 'The Big Day tại Hozo, TP. Hồ Chí Minh' },
        src: [11],
      },
      {
        title: { en: 'Theatre as a way to talk', vi: 'Sân khấu như một cách để trò chuyện' },
        body: {
          en: 'Life Art and London’s PAN Intercultural trained teachers, students and counsellors in forum theatre — a method for discussing school violence and gender equality out loud.',
          vi: 'Life Art cùng PAN Intercultural (London) tập huấn sân khấu diễn đàn cho giáo viên, sinh viên và chuyên viên tâm lý — một phương pháp để nói thẳng về bạo lực học đường và bình đẳng giới.',
        },
        projects: ['forum-theatre'],
        photo: 'forum-theatre',
        caption: { en: 'Forum theatre training, Life Art × PAN Intercultural', vi: 'Tập huấn sân khấu diễn đàn, Life Art × PAN Intercultural' },
        src: [15],
      },
      {
        title: { en: 'City leaders compare notes with Edinburgh', vi: 'Lãnh đạo các thành phố trao đổi kinh nghiệm với Edinburgh' },
        body: {
          en: 'Government and cultural-industry leaders from Ha Noi, Da Nang and Ho Chi Minh City met governments, festivals and creative organisations in Edinburgh through the Momentum Delegation Programme.',
          vi: 'Lãnh đạo chính quyền và ngành công nghiệp văn hoá từ Hà Nội, Đà Nẵng và TP. Hồ Chí Minh gặp gỡ chính quyền, các liên hoan và tổ chức sáng tạo tại Edinburgh qua chương trình Momentum.',
        },
        projects: ['momentum'],
        src: [11],
      },
    ],
    stats: [
      { value: 350000, label: { en: 'people in Viet Nam took part in or enjoyed arts and culture face to face', vi: 'người tại Việt Nam trực tiếp tham gia và thưởng thức các hoạt động văn hoá nghệ thuật' }, evidence: 'output', src: 11, viz: 'dots' },
      { value: 1500, suffix: '+', label: { en: 'artists and creatives in the UK and Viet Nam connected', vi: 'nghệ sĩ và người làm sáng tạo ở Anh và Việt Nam được kết nối' }, evidence: 'output', src: 11 },
      { value: 50, label: { en: 'arts and cultural organisations supported with grants', vi: 'tổ chức văn hoá nghệ thuật nhận tài trợ' }, evidence: 'output', src: 11 },
      { value: 20000, label: { en: 'in the crowd for The Big Day at Hozo', vi: 'khán giả xem The Big Day tại Hozo' }, evidence: 'output', src: 11 },
    ],
    statsNote: {
      en: 'The report says these connections are “leading to long-term partnerships”. That is a direction of travel, not yet a measured result.',
      vi: 'Báo cáo cho biết các kết nối này đang “dẫn tới quan hệ đối tác lâu dài”. Đó là một hướng đi, chưa phải kết quả đã được đo lường.',
    },
    people: [
      {
        name: 'Duc Anh (DA)',
        role: { en: 'Founder, Ha Noi Rock City — on collaborating with Sheffield-based Sensoria', vi: 'Nhà sáng lập Ha Noi Rock City — về hợp tác với Sensoria tại Sheffield' },
        quote: {
          en: 'We facilitated a cross-cultural exchange that highlighted the shared challenges and opportunities faced by artists and music communities in both cities, despite being separated by thousands of miles.',
          vi: 'Chúng tôi đã tạo nên một cuộc trao đổi liên văn hoá làm nổi bật những thách thức và cơ hội chung mà nghệ sĩ và cộng đồng âm nhạc ở cả hai thành phố đang đối mặt, dù cách nhau hàng nghìn dặm.',
        },
        photo: 'duc-anh',
        src: 13,
      },
      {
        name: 'Chu Kim Duc',
        role: { en: 'Founder, Think Playgrounds — on a STEAM and ecology event at Phuc Tan Forest Park', vi: 'Nhà sáng lập Think Playgrounds — về sự kiện STEAM và sinh thái tại Công viên rừng Phúc Tân' },
        quote: {
          en: 'Beyond environmental impact, the event has fostered a stronger sense of community and collaboration among diverse groups of people.',
          vi: 'Vượt ra ngoài tác động về môi trường, sự kiện đã vun đắp tinh thần cộng đồng và hợp tác mạnh mẽ hơn giữa những nhóm người rất khác nhau.',
        },
        photo: 'chu-kim-duc',
        src: 12,
      },
    ],
    becoming: {
      en: 'We’re becoming a Vietnam that doesn’t import or export culture. It co-writes it.',
      vi: 'Chúng ta đang trở thành một Việt Nam không nhập khẩu hay xuất khẩu văn hoá. Mà cùng thế giới đồng sáng tác.',
    },
    pledge: {
      en: 'By 2030, I want to live in a Vietnam whose artists create with the world, not just for it.',
      vi: 'Đến năm 2030, tôi muốn sống trong một Việt Nam nơi nghệ sĩ sáng tạo cùng thế giới, chứ không chỉ cho thế giới xem.',
    },
    fact: {
      en: 'Already happening: more than 1,500 artists and creatives and 50 organisations in the UK and Viet Nam were connected in 2024–25.',
      vi: 'Đang diễn ra: hơn 1.500 nghệ sĩ, người làm sáng tạo và 50 tổ chức ở Anh và Việt Nam đã được kết nối trong năm 2024–25.',
    },
    factSrc: 11,
    motion: {
      en: 'Two systems make a third. Two independent line fields drift across each other; where they cross, a new pattern of points appears that belongs to neither.',
      vi: 'Hai hệ tạo nên hệ thứ ba. Hai trường nét độc lập trôi qua nhau; nơi chúng giao nhau hiện ra một lớp điểm mới không thuộc về bên nào.',
    },
    rationale: {
      en: 'The arts portfolio is built on pairs — a Vietnamese organisation and a UK one — and the report’s own testimony stresses shared problems rather than one-way transfer. The world is about co-authorship, with the British Council as the introduction, not the author.',
      vi: 'Danh mục nghệ thuật được xây trên những cặp đôi — một tổ chức Việt Nam và một tổ chức Anh — và chính lời kể trong báo cáo nhấn mạnh các vấn đề chung chứ không phải chuyển giao một chiều. Thế giới này nói về đồng sáng tác; Hội đồng Anh là người giới thiệu, không phải tác giả.',
    },
  },

  {
    id: 'postcode',
    n: 3,
    color: '#FEEB00',
    ink: '#23085A',
    title: { en: 'A world where talent has no postcode', vi: 'Nơi tài năng không phụ thuộc nơi bạn sinh ra' },
    short: { en: 'Talent has no postcode', vi: 'Tài năng không cần địa chỉ' },
    imagine: {
      en: 'What if the best English teacher in the country worked three hours from the nearest city?',
      vi: 'Sẽ thế nào nếu giáo viên tiếng Anh giỏi nhất nước lại đang dạy ở một ngôi trường cách thành phố ba giờ xe?',
    },
    imagineSub: {
      en: 'And every other teacher could learn from her by Monday.',
      vi: 'Và mọi giáo viên khác đều có thể học từ cô ngay thứ Hai.',
    },
    visions: [
      {
        en: 'Sunday night, a teacher in a mountain district posts a lesson idea. By Monday, classrooms in seven provinces have tried it.',
        vi: 'Tối Chủ nhật, một cô giáo ở huyện miền núi đăng một ý tưởng bài giảng. Sang thứ Hai, lớp học ở bảy tỉnh đã dạy thử.',
      },
      {
        en: 'A child whose first language isn’t Vietnamese learns English through both. Her teacher was trained for exactly that.',
        vi: 'Một em nhỏ có tiếng mẹ đẻ không phải tiếng Việt học tiếng Anh qua cả hai ngôn ngữ. Cô giáo của em được đào tạo để làm đúng điều đó.',
      },
      {
        en: '“Where did you go to school?” stops being the first question in a job interview.',
        vi: '“Em học trường nào?” không còn là câu hỏi đầu tiên trong buổi phỏng vấn xin việc.',
      },
    ],
    happeningLead: {
      en: 'Teachers far from the big cities are already building their own networks — and passing on what works.',
      vi: 'Giáo viên ở xa các thành phố lớn đang tự xây mạng lưới của mình — và truyền cho nhau những gì hiệu quả.',
    },
    stories: [
      {
        title: { en: 'Teacher groups in seven provinces', vi: 'Nhóm sinh hoạt chuyên môn giáo viên tại bảy tỉnh' },
        body: {
          en: '994 teachers took part in Teacher Activity Groups in Yen Bai, Tuyen Quang, Thai Nguyen, Quang Ninh, Nghe An, Thua Thien Hue and An Giang — peer-led professional development, built with Vietnamese and UK universities.',
          vi: '994 giáo viên tham gia các Nhóm sinh hoạt chuyên môn (TAGs) tại Yên Bái, Tuyên Quang, Thái Nguyên, Quảng Ninh, Nghệ An, Thừa Thiên Huế và An Giang — mô hình phát triển chuyên môn do đồng nghiệp dẫn dắt, xây dựng cùng các trường đại học Việt Nam và Anh.',
        },
        projects: ['tags'],
        photo: 'esl-teachers',
        caption: { en: 'Lecturers and teachers share solutions', vi: 'Giảng viên và giáo viên chia sẻ giải pháp' },
        src: [7, 37],
      },
      {
        title: { en: 'A staffroom on Zalo', vi: 'Một phòng giáo viên trên Zalo' },
        body: {
          en: 'VietTESOL, Ha Noi Pedagogical University 2 and Can Tho University set up more than 40 communities of practice on Zalo and Facebook. Over 4,300 teachers are active in them; 35 facilitators and key teachers lead sessions.',
          vi: 'VietTESOL, Đại học Sư phạm Hà Nội 2 và Đại học Cần Thơ lập hơn 40 cộng đồng thực hành trên Zalo và Facebook. Hơn 4.300 giáo viên đang hoạt động trong đó; 35 điều phối viên và giáo viên cốt cán dẫn dắt các buổi sinh hoạt.',
        },
        projects: ['teef'],
        src: [39],
      },
      {
        title: { en: 'Teaching in more than one mother tongue', vi: 'Dạy học khi lớp có nhiều tiếng mẹ đẻ' },
        body: {
          en: 'In Lang Son and Son La, a research project worked with 15 English teachers, 30 subject teachers and five teacher educators on multilingualism and teaching linguistic-minority students in rural schools.',
          vi: 'Tại Lạng Sơn và Sơn La, một dự án nghiên cứu làm việc với 15 giáo viên tiếng Anh, 30 giáo viên bộ môn và năm giảng viên sư phạm về đa ngữ và việc dạy học sinh dân tộc thiểu số ở trường nông thôn.',
        },
        projects: ['eltra-minority'],
        src: [36],
      },
      {
        title: { en: 'Teenagers build an AI tutor for an SOS village', vi: 'Học sinh xây trợ giảng AI cho một làng trẻ SOS' },
        body: {
          en: 'Students at Cau Giay Secondary School in Ha Noi won the East Asia round of the Your World competition, ahead of 24 teams, with a project applying AI to improve English tutoring for children at a local SOS village.',
          vi: 'Học sinh Trường THCS Cầu Giấy (Hà Nội) giành giải khu vực Đông Á cuộc thi Your World, vượt qua 24 đội, với dự án ứng dụng AI để cải thiện việc phụ đạo tiếng Anh cho trẻ em tại một làng trẻ SOS địa phương.',
        },
        projects: ['your-world'],
        photo: 'cau-giay-winner',
        caption: { en: 'Cau Giay Secondary School, East Asia regional winner', vi: 'Trường THCS Cầu Giấy, quán quân khu vực Đông Á' },
        src: [45],
      },
      {
        title: { en: 'Equity written into the plan', vi: 'Công bằng được viết vào kế hoạch' },
        body: {
          en: 'A study for the Ministry of Education and Training on English teaching beyond 2025 puts teacher quality, equity and inclusion at its centre. 270 delegates debated it in a two-day policy dialogue.',
          vi: 'Một nghiên cứu phục vụ Bộ Giáo dục và Đào tạo về dạy tiếng Anh sau năm 2025 đặt chất lượng giáo viên, công bằng và hoà nhập vào trọng tâm. 270 đại biểu đã thảo luận trong đối thoại chính sách kéo dài hai ngày.',
        },
        projects: ['esl-agenda'],
        photo: 'policy-dialogue',
        caption: { en: 'Policy dialogue on English language teaching', vi: 'Đối thoại chính sách về dạy học tiếng Anh' },
        src: [38],
      },
    ],
    stats: [
      { value: 4300, suffix: '+', label: { en: 'teachers active in online communities of practice', vi: 'giáo viên hoạt động trong các cộng đồng thực hành trực tuyến' }, evidence: 'output', src: 39, viz: 'dots' },
      { value: 994, label: { en: 'teachers in seven provinces in Teacher Activity Groups', vi: 'giáo viên ở bảy tỉnh tham gia Nhóm sinh hoạt chuyên môn' }, evidence: 'output', src: 7 },
      { value: 2712, label: { en: 'teachers took British Council online courses, with high completion rates', vi: 'giáo viên tham gia khoá học trực tuyến của Hội đồng Anh, tỷ lệ hoàn thành cao' }, evidence: 'outcome', src: 39 },
      { value: 2254, label: { en: 'registrations from Viet Nam for the ASEAN TeachingEnglish Online Conference', vi: 'lượt đăng ký từ Việt Nam cho Hội thảo trực tuyến ASEAN TeachingEnglish' }, evidence: 'output', src: 37 },
    ],
    statsNote: {
      en: 'Participation is well evidenced. What changed for pupils in those classrooms is not reported — that is the next thing to measure.',
      vi: 'Số người tham gia được ghi nhận rõ. Điều gì đã thay đổi với học sinh trong các lớp học ấy thì chưa được báo cáo — đó là điều cần đo tiếp theo.',
    },
    people: [
      {
        name: 'Professor Nguyen Hoa',
        role: { en: 'President, VietTESOL Association', vi: 'Chủ tịch Hội VietTESOL' },
        quote: {
          en: 'Beyond enhancing teaching practices, this project has fostered a dynamic community of educators committed to continuous learning and collaboration.',
          vi: 'Không chỉ nâng cao thực hành giảng dạy, dự án còn vun đắp một cộng đồng nhà giáo năng động, cam kết học hỏi và hợp tác không ngừng.',
        },
        src: 39,
      },
      {
        name: '35 facilitators and key teachers',
        role: {
          en: 'The teachers who run professional-development sessions for their peers inside the communities of practice. The report does not name them.',
          vi: 'Những giáo viên trực tiếp tổ chức các buổi bồi dưỡng chuyên môn cho đồng nghiệp trong cộng đồng thực hành. Báo cáo không nêu tên họ.',
        },
        src: 39,
      },
      {
        name: 'The Your World team, Cau Giay Secondary School',
        role: {
          en: 'Students aged 14–17 whose AI tutoring project for a local SOS village won the East Asia region. The report does not name them individually.',
          vi: 'Các học sinh 14–17 tuổi có dự án trợ giảng AI cho một làng trẻ SOS giành giải khu vực Đông Á. Báo cáo không nêu tên từng em.',
        },
        photo: 'cau-giay-winner',
        src: 45,
      },
    ],
    becoming: {
      en: 'We’re becoming a Vietnam where a great teacher is never more than a message away.',
      vi: 'Chúng ta đang trở thành một Việt Nam nơi một người thầy giỏi chỉ cách ta một tin nhắn.',
    },
    pledge: {
      en: 'By 2030, I want to live in a Vietnam where the place you grow up doesn’t decide how far you can go.',
      vi: 'Đến năm 2030, tôi muốn sống trong một Việt Nam nơi quê quán không quyết định bạn đi được bao xa.',
    },
    fact: {
      en: 'Already happening: over 4,300 teachers are active in more than 40 online communities of practice.',
      vi: 'Đang diễn ra: hơn 4.300 giáo viên đang hoạt động trong hơn 40 cộng đồng thực hành trực tuyến.',
    },
    factSrc: 39,
    motion: {
      en: 'Boundaries dissolve. Points start crowded into two clusters inside a grid of walls; the walls fade and the points spread until the whole field is evenly lit.',
      vi: 'Ranh giới tan dần. Các điểm ban đầu dồn vào hai cụm giữa một lưới tường ngăn; tường mờ đi và các điểm lan ra cho tới khi cả trường sáng đều.',
    },
    rationale: {
      en: 'The English and schools work is strikingly non-metropolitan: its geography is Yen Bai, Son La, Lang Son, An Giang, Hau Giang — and its method is teachers teaching teachers. The world names what that adds up to: opportunity that travels.',
      vi: 'Mảng tiếng Anh và giáo dục phổ thông có địa bàn rất “không đô thị”: Yên Bái, Sơn La, Lạng Sơn, An Giang, Hậu Giang — và phương pháp là giáo viên dạy giáo viên. Thế giới này gọi tên điều mà tất cả cộng lại: cơ hội biết di chuyển.',
    },
  },

  {
    id: 'delta',
    n: 4,
    color: '#5DEB4B',
    ink: '#23085A',
    title: { en: 'A world where the young lead on climate', vi: 'Nơi người trẻ dẫn đầu trước biến đổi khí hậu' },
    short: { en: 'The young lead on climate', vi: 'Người trẻ dẫn đầu về khí hậu' },
    imagine: {
      en: 'What if the people with the most future were the ones deciding it?',
      vi: 'Sẽ thế nào nếu những người còn nhiều tương lai nhất lại là người quyết định tương lai?',
    },
    imagineSub: {
      en: 'Start where the water is already rising.',
      vi: 'Hãy bắt đầu từ nơi nước đang dâng.',
    },
    visions: [
      {
        en: 'In a Mekong Delta commune, the flood plan is presented by a 24-year-old. The room takes notes.',
        vi: 'Ở một xã miền Tây, kế hoạch ứng phó lũ do một bạn trẻ 24 tuổi trình bày. Cả phòng ghi chép.',
      },
      {
        en: 'Climate skills are a module at every university in the region — written with students, not for them.',
        vi: 'Kỹ năng khí hậu là một học phần ở mọi trường đại học trong vùng — viết cùng sinh viên, chứ không phải viết cho sinh viên.',
      },
      {
        en: 'A project that began with a dozen friends and one mentor is now how the whole province does it.',
        vi: 'Một dự án bắt đầu với mươi người bạn và một người cố vấn giờ đã thành cách làm của cả tỉnh.',
      },
    ],
    happeningLead: {
      en: 'In the Mekong Delta, young people are not waiting to be asked.',
      vi: 'Ở Đồng bằng sông Cửu Long, người trẻ không đợi được hỏi ý kiến.',
    },
    stories: [
      {
        title: { en: 'A network of 880, across the Delta', vi: 'Mạng lưới 880 người trẻ khắp miền Tây' },
        body: {
          en: 'Young people from Kien Giang, Soc Trang, Can Tho, Bac Lieu, Dong Thap and Tra Vinh formed a network — convened by the DRAGON-Mekong Institute at Can Tho University — of people “concerned and willing to act” for the region.',
          vi: 'Người trẻ từ Kiên Giang, Sóc Trăng, Cần Thơ, Bạc Liêu, Đồng Tháp và Trà Vinh lập nên một mạng lưới — do Viện DRAGON-Mekong, Đại học Cần Thơ kết nối — gồm những người “quan tâm và sẵn sàng hành động” vì vùng đất này.',
        },
        projects: ['ycore'],
        photo: 'ycore',
        caption: { en: 'Y-CoRe youth members', vi: 'Các thành viên trẻ của Y-CoRe' },
        src: [33],
      },
      {
        title: { en: 'Eight projects, twelve mentors, three months', vi: 'Tám dự án, mười hai cố vấn, ba tháng' },
        body: {
          en: 'University students and local youth ran eight social action projects with their communities on climate-related issues. Twelve mentors backed them over three months.',
          vi: 'Sinh viên và thanh niên địa phương thực hiện tám dự án hành động xã hội cùng cộng đồng về các vấn đề liên quan đến khí hậu. Mười hai cố vấn đồng hành suốt ba tháng.',
        },
        projects: ['ycore'],
        photo: 'youth-workshop',
        caption: { en: 'Youth workshop in the Mekong Delta', vi: 'Tập huấn thanh niên tại Đồng bằng sông Cửu Long' },
        src: [33],
      },
      {
        title: { en: 'A toolkit that made it into the lecture hall', vi: 'Một bộ công cụ đã bước vào giảng đường' },
        body: {
          en: 'Two universities successfully applied the Climate Skills toolkit in pilot teaching — part of Climate Skills Viet Nam: Seeds for Green Transition at Mekong Delta.',
          vi: 'Hai trường đại học đã áp dụng thành công bộ công cụ Kỹ năng Khí hậu trong giảng dạy thí điểm — thuộc dự án Climate Skills Viet Nam: Seeds for Green Transition at Mekong Delta.',
        },
        projects: ['climate-skills'],
        src: [33],
      },
      {
        title: { en: 'On national television, ten times', vi: 'Mười lần lên sóng truyền hình quốc gia' },
        body: {
          en: 'Viet Nam Television’s News Department produced ten episodes of Preparation for Life on skills for youth for a sustainable future. Four policy dialogues put young people in the room with Mekong decision-makers.',
          vi: 'Ban Thời sự Đài Truyền hình Việt Nam sản xuất mười tập chuyên mục “Preparation for Life” về kỹ năng cho thanh niên vì tương lai bền vững. Bốn đối thoại chính sách đưa người trẻ ngồi cùng bàn với những người ra quyết định ở vùng Mekong.',
        },
        projects: ['ycore-vtv', 'ycore'],
        photo: 'youth-stakeholders',
        caption: { en: 'Stakeholder meeting, Skills for Youth for a Sustainable Future', vi: 'Họp tham vấn Kỹ năng cho thanh niên vì một tương lai bền vững' },
        src: [33],
      },
      {
        title: { en: 'And in the labs: floods, transport, crops', vi: 'Và trong phòng thí nghiệm: lũ, giao thông, cây trồng' },
        body: {
          en: 'Three research fellowships on flood resilience, sustainable transport and crop resilience were supported through the International Science Partnerships Fund.',
          vi: 'Ba học bổng nghiên cứu về chống chịu lũ lụt, giao thông bền vững và khả năng chống chịu của cây trồng được hỗ trợ qua Quỹ Đối tác Khoa học Quốc tế (ISPF).',
        },
        projects: ['ispf-fellowships'],
        src: [29],
      },
    ],
    stats: [
      { value: 880, label: { en: 'young people in the Mekong Delta network, trained in climate skills', vi: 'người trẻ miền Tây trong mạng lưới, được đào tạo kỹ năng khí hậu' }, evidence: 'output', src: 33, viz: 'dots' },
      { value: 8, label: { en: 'youth-led social action projects', vi: 'dự án hành động xã hội do thanh niên dẫn dắt' }, evidence: 'output', src: 33 },
      { value: 30, label: { en: 'national and international dialogues and trainings', vi: 'đối thoại và tập huấn trong nước, quốc tế' }, evidence: 'activity', src: 33 },
      { value: 2, label: { en: 'universities piloted the Climate Skills toolkit in teaching', vi: 'trường đại học thí điểm giảng dạy bộ công cụ Kỹ năng Khí hậu' }, evidence: 'outcome', src: 33 },
    ],
    statsNote: {
      en: 'A partner in the report says youth projects “have been implemented and applied in practice” in Can Tho, Soc Trang and Bac Lieu. That is testimony, not yet independent evaluation.',
      vi: 'Một đối tác trong báo cáo cho biết các dự án của thanh niên “đã được triển khai và áp dụng vào thực tế” tại Cần Thơ, Sóc Trăng, Bạc Liêu. Đó là lời chứng, chưa phải đánh giá độc lập.',
    },
    people: [
      {
        name: 'Lam Thi Diem Thuy',
        role: { en: 'Y-CoRe youth member', vi: 'Thành viên trẻ Y-CoRe' },
        quote: {
          en: 'For me, every journey needs a starting point. And the stop at Y-CoRe gave me the starting point, equipped me with the opportunities, connections and tools to act for the community.',
          vi: 'Với tôi, hành trình nào cũng cần một điểm xuất phát. Và trạm dừng Y-CoRe đã cho tôi điểm xuất phát ấy, trao cho tôi cơ hội, kết nối và công cụ để hành động vì cộng đồng.',
        },
        src: 34,
      },
      {
        name: 'Nguyen Duc Trung',
        role: { en: 'Y-CoRe youth member', vi: 'Thành viên trẻ Y-CoRe' },
        quote: {
          en: 'Turning proactivity into the key to unlocking opportunities for skill development: teamwork, leadership, public speaking, time and plan management, communication, and working in a multicultural environment.',
          vi: 'Biến sự chủ động thành chìa khoá mở ra cơ hội phát triển kỹ năng: làm việc nhóm, lãnh đạo, nói trước công chúng, quản lý thời gian và kế hoạch, giao tiếp, và làm việc trong môi trường đa văn hoá.',
        },
        src: 34,
      },
      {
        name: 'Phan Ky Trung, MSc',
        role: { en: 'Youth Programme Manager, DRAGON-Mekong Institute, Can Tho University', vi: 'Quản lý Chương trình Thanh niên, Viện DRAGON-Mekong, Đại học Cần Thơ' },
        quote: {
          en: 'From being a member of a networking programme, I’ve taken the role of developing projects for youth, organising and coordinating activities, and then working directly with individual young people and youth groups as an advisor and expert.',
          vi: 'Từ một thành viên của chương trình kết nối, tôi đã đảm nhận vai trò xây dựng dự án cho thanh niên, tổ chức và điều phối hoạt động, rồi làm việc trực tiếp với từng bạn trẻ và nhóm thanh niên với tư cách cố vấn và chuyên gia.',
        },
        src: 34,
      },
      {
        name: 'Associate Professor Dr Van Pham Dang Tri',
        role: { en: 'Director, DRAGON-Mekong Institute, Can Tho University', vi: 'Viện trưởng Viện DRAGON-Mekong, Đại học Cần Thơ' },
        quote: {
          en: 'We will not have a future if we do not act now… to have a sustainable future, we must act from today.',
          vi: 'Chúng ta sẽ không có tương lai nếu không hành động ngay bây giờ… muốn có một tương lai bền vững, ta phải hành động từ hôm nay.',
        },
        src: 34,
      },
    ],
    becoming: {
      en: 'We’re becoming a Vietnam that doesn’t wait for the future to arrive before acting on it.',
      vi: 'Chúng ta đang trở thành một Việt Nam không đợi tương lai đến rồi mới hành động.',
    },
    pledge: {
      en: 'By 2030, I want to live in a Vietnam where young people lead the response to the climate they will inherit.',
      vi: 'Đến năm 2030, tôi muốn sống trong một Việt Nam nơi người trẻ dẫn dắt cách ứng phó với khí hậu mà chính họ sẽ thừa hưởng.',
    },
    fact: {
      en: 'Already happening: 880 young people across the Mekong Delta have formed a network to act on climate.',
      vi: 'Đang diễn ra: 880 người trẻ khắp Đồng bằng sông Cửu Long đã lập mạng lưới hành động vì khí hậu.',
    },
    factSrc: 33,
    motion: {
      en: 'Ripples that become currents. Small rings spread from single points along a river line and overlap until the whole surface is moving. Touch adds a ripple.',
      vi: 'Gợn sóng thành dòng chảy. Những vòng nhỏ lan ra từ từng điểm dọc một dòng sông và chồng lên nhau cho tới khi cả mặt nước chuyển động. Chạm để thêm một gợn sóng.',
    },
    rationale: {
      en: 'Youth Connect is the report’s clearest example of protagonists who are not institutions. Its own testimony traces a ladder — member, project leader, advisor — which is the human shape of “leading”. Science fellowships on floods and crops show the same priority from the research side.',
      vi: 'Youth Connect là ví dụ rõ nhất trong báo cáo về những nhân vật chính không phải là tổ chức. Chính các lời kể vẽ ra một nấc thang — thành viên, trưởng dự án, cố vấn — đó là hình hài con người của hai chữ “dẫn đầu”. Các học bổng khoa học về lũ và cây trồng cho thấy cùng ưu tiên ấy từ phía nghiên cứu.',
    },
  },

  {
    id: 'learn',
    n: 5,
    color: '#00DCFF',
    ink: '#23085A',
    title: { en: 'A world where the world comes to learn', vi: 'Nơi thế giới tìm đến để học' },
    short: { en: 'The world comes to learn', vi: 'Thế giới tìm đến để học' },
    imagine: {
      en: 'What if a world-class degree no longer meant a one-way ticket?',
      vi: 'Sẽ thế nào nếu tấm bằng đẳng cấp thế giới không còn đồng nghĩa với tấm vé một chiều?',
    },
    imagineSub: {
      en: 'And some of the tickets pointed here.',
      vi: 'Và có những tấm vé lại hướng về đây.',
    },
    visions: [
      {
        en: 'A student in Da Nang compares two UK degrees on her phone. Both are taught twenty minutes from home.',
        vi: 'Một sinh viên ở Đà Nẵng so sánh hai chương trình cấp bằng Anh quốc trên điện thoại. Cả hai đều học cách nhà hai mươi phút.',
      },
      {
        en: 'A lecture hall in Ha Noi. A third of the class flew in to be there.',
        vi: 'Một giảng đường ở Hà Nội. Một phần ba lớp đã bay đến để được ngồi đây.',
      },
      {
        en: 'A graduate comes home from the UK and finds a network waiting — not a gap in her CV.',
        vi: 'Một cựu du học sinh từ Anh trở về và thấy một mạng lưới đang chờ — chứ không phải một khoảng trống trong CV.',
      },
    ],
    happeningLead: {
      en: 'Universities here are rebuilding themselves to a standard the world can read.',
      vi: 'Các trường đại học ở đây đang tự làm mới mình theo một chuẩn mà thế giới đọc hiểu được.',
    },
    stories: [
      {
        title: { en: 'Two universities on the road to UK accreditation', vi: 'Hai trường đại học trên đường tới kiểm định Anh quốc' },
        body: {
          en: 'After a scoping visit by the UK Quality Assurance Agency, Ha Noi University of Science and Technology and Industrial University of Ho Chi Minh City acted on its recommendations and are now qualified to proceed to the next steps of official QAA accreditation in 2025.',
          vi: 'Sau chuyến khảo sát của Cơ quan Bảo đảm Chất lượng Anh quốc (QAA), Đại học Bách khoa Hà Nội và Đại học Công nghiệp TP. Hồ Chí Minh đã thực hiện các khuyến nghị và hiện đủ điều kiện bước sang các bước tiếp theo của kiểm định chính thức QAA trong năm 2025.',
        },
        projects: ['qa-accreditation'],
        photo: 'gap-analysis',
        caption: { en: 'Gap analysis at a Viet Nam higher education institution', vi: 'Phân tích khoảng cách tại một cơ sở giáo dục đại học Việt Nam' },
        src: [22],
      },
      {
        title: { en: '1,100 people learning a shared language of quality', vi: '1.100 người cùng học một ngôn ngữ chung về chất lượng' },
        body: {
          en: 'With the Viet Nam Education Quality Management Agency, 17 dialogues and workshops built capacity for over 1,100 quality-assurance leaders, managers and practitioners — and produced a shared glossary of terms.',
          vi: 'Cùng Cục Quản lý chất lượng, 17 đối thoại và hội thảo đã nâng cao năng lực cho hơn 1.100 lãnh đạo, quản lý và chuyên viên bảo đảm chất lượng — và cho ra đời một bảng thuật ngữ dùng chung.',
        },
        projects: ['qa-accreditation'],
        photo: 'qa-workshop',
        caption: { en: 'Quality assurance workshop', vi: 'Hội thảo bảo đảm chất lượng' },
        src: [18, 22],
      },
      {
        title: { en: 'Every UK–Viet Nam joint degree, in one place', vi: 'Mọi chương trình liên kết Anh–Việt, ở cùng một nơi' },
        body: {
          en: 'A portal built with the Higher Education Department lists all transnational programmes in Viet Nam for students and parents. Four Vietnamese universities led a consortium whose workshops reached over 400 staff from 75 institutions.',
          vi: 'Một cổng thông tin xây dựng cùng Vụ Giáo dục Đại học liệt kê toàn bộ chương trình liên kết đào tạo tại Việt Nam cho học sinh và phụ huynh. Bốn trường đại học Việt Nam dẫn dắt một liên minh, các hội thảo tập huấn tiếp cận hơn 400 cán bộ từ 75 cơ sở.',
        },
        projects: ['tne-portal', 'tne-consortium'],
        photo: 'tne-roundtable',
        caption: { en: 'Roundtable on Innovating TNE', vi: 'Toạ đàm Đổi mới giáo dục xuyên quốc gia' },
        src: [18, 19],
      },
      {
        title: { en: '300+ experiments in how a university runs', vi: 'Hơn 300 thử nghiệm về cách vận hành một trường đại học' },
        body: {
          en: 'The Digi:Đổi project spearheaded over 300 digital-transformation initiatives at national scale — from flipped classrooms to AI as a classroom resource. A self-assessment tool adapted from the UK’s Jisc model was piloted across partner universities.',
          vi: 'Dự án Digi:Đổi khởi xướng hơn 300 sáng kiến chuyển đổi số ở quy mô quốc gia — từ lớp học đảo ngược đến dùng AI làm học liệu. Một công cụ tự đánh giá, điều chỉnh từ mô hình Jisc của Anh, đã được thí điểm tại các trường đối tác.',
        },
        projects: ['digital-transformation'],
        src: [24],
      },
      {
        title: { en: 'An idea from Viet Nam, adopted in three countries', vi: 'Một sáng kiến từ Việt Nam, được ba nước áp dụng' },
        body: {
          en: 'The Agents Support Group — study-abroad counsellors nominated by their peers to speak for the sector — originated in Viet Nam. It has been identified as best practice and rolled out to China, India and Pakistan.',
          vi: 'Nhóm Hỗ trợ Đại lý — các tư vấn viên du học do đồng nghiệp đề cử để đại diện cho ngành — khởi nguồn từ Việt Nam. Mô hình được ghi nhận là thực hành tốt và đã triển khai sang Trung Quốc, Ấn Độ và Pakistan.',
        },
        projects: ['agents'],
        src: [27],
      },
    ],
    stats: [
      { value: 1100, suffix: '+', label: { en: 'quality-assurance leaders, managers and practitioners built capacity', vi: 'lãnh đạo, quản lý và chuyên viên bảo đảm chất lượng được nâng cao năng lực' }, evidence: 'output', src: 18, viz: 'dots' },
      { value: 300, suffix: '+', label: { en: 'digital-transformation initiatives at national scale', vi: 'sáng kiến chuyển đổi số ở quy mô quốc gia' }, evidence: 'output', src: 24 },
      { value: 919000, label: { en: 'views of five videos about UK degrees taught in Viet Nam', vi: 'lượt xem năm video về chương trình cấp bằng Anh quốc tại Việt Nam' }, evidence: 'output', src: 19 },
      { value: 17, label: { en: 'active partnership grants linking two UK nations with seven Vietnamese cities and provinces', vi: 'khoản tài trợ đối tác đang hoạt động, nối hai vùng của Vương quốc Anh với bảy tỉnh thành Việt Nam' }, evidence: 'activity', src: 18 },
    ],
    statsNote: {
      en: 'Becoming a regional education hub is Viet Nam’s stated ambition, analysed in a research report this year. It has not happened yet.',
      vi: 'Trở thành trung tâm giáo dục của khu vực là tham vọng mà Việt Nam đã nêu, được phân tích trong một báo cáo nghiên cứu năm nay. Điều đó chưa thành hiện thực.',
    },
    people: [
      {
        name: 'Associate Professor Huynh Quyet Thang',
        role: { en: 'President, Ha Noi University of Science and Technology', vi: 'Giám đốc Đại học Bách khoa Hà Nội' },
        quote: {
          en: 'This project has strongly helped enhance our internal quality assurance, building a culture of quality towards international standards, which contributes to our positioning in the international stand.',
          vi: 'Dự án đã giúp chúng tôi tăng cường mạnh mẽ công tác bảo đảm chất lượng bên trong, xây dựng văn hoá chất lượng hướng tới chuẩn quốc tế, góp phần định vị nhà trường trên trường quốc tế.',
        },
        src: 20,
      },
      {
        name: 'Dr Phan Hong Hai',
        role: { en: 'President, Industrial University of Ho Chi Minh City', vi: 'Hiệu trưởng Trường Đại học Công nghiệp TP. Hồ Chí Minh' },
        quote: {
          en: 'The Gap analysis helps us review our internal quality assurance, identifying the gaps and areas for improvement, and giving us valuable experience to conduct a pilot accreditation.',
          vi: 'Phân tích khoảng cách giúp chúng tôi rà soát công tác bảo đảm chất lượng bên trong, nhận diện những khoảng trống và lĩnh vực cần cải thiện, đồng thời cho chúng tôi kinh nghiệm quý để tiến hành kiểm định thí điểm.',
        },
        src: 21,
      },
      {
        name: 'Associate Professor Dr Diep Thanh Tung',
        role: { en: 'Tra Vinh University — on the digital-transformation projects', vi: 'Trường Đại học Trà Vinh — về các dự án chuyển đổi số' },
        quote: {
          en: 'With the tools provided by the project, Tra Vinh University will carry out periodic assessments of our digital transformation capacity in accordance with each stage of our development.',
          vi: 'Với các công cụ do dự án cung cấp, Trường Đại học Trà Vinh sẽ định kỳ đánh giá năng lực chuyển đổi số của mình phù hợp với từng giai đoạn phát triển.',
        },
        src: 24,
      },
      {
        name: 'Professor Huynh Van Chuong',
        role: { en: 'Director General, Viet Nam Education Quality Management Agency, Ministry of Education and Training', vi: 'Cục trưởng Cục Quản lý chất lượng, Bộ Giáo dục và Đào tạo' },
        quote: {
          en: 'This partnership provides essential input to help the Quality Management Department adjust policies, including the set of quality standards for higher education institutions and training programmes.',
          vi: 'Quan hệ hợp tác này cung cấp đầu vào thiết yếu giúp Cục Quản lý chất lượng điều chỉnh chính sách, trong đó có bộ tiêu chuẩn chất lượng cho cơ sở giáo dục đại học và chương trình đào tạo.',
        },
        src: 20,
      },
    ],
    becoming: {
      en: 'We’re becoming a Vietnam where “international standard” is simply the standard.',
      vi: 'Chúng ta đang trở thành một Việt Nam nơi “chuẩn quốc tế” đơn giản chính là chuẩn.',
    },
    pledge: {
      en: 'By 2030, I want to live in a Vietnam where a world-class education is something you can find at home.',
      vi: 'Đến năm 2030, tôi muốn sống trong một Việt Nam nơi nền giáo dục đẳng cấp thế giới có ngay tại quê nhà.',
    },
    fact: {
      en: 'Already happening: two Vietnamese universities are qualified to proceed to the next steps of UK QAA accreditation.',
      vi: 'Đang diễn ra: hai trường đại học Việt Nam đã đủ điều kiện bước sang các bước tiếp theo của kiểm định QAA Anh quốc.',
    },
    factSrc: 22,
    motion: {
      en: 'Orbits that find a centre. Paths that begin as separate arcs bend inward, and travellers on them arrive from every edge of the screen at one bright point.',
      vi: 'Những quỹ đạo tìm thấy tâm. Các đường đi ban đầu là những cung riêng rẽ dần uốn vào trong, và những điểm di chuyển từ mọi rìa màn hình cùng về một điểm sáng.',
    },
    rationale: {
      en: 'Quality assurance, transnational education, digital transformation, Study UK and alumni look like five workstreams. Read together they are one bet, and it is Viet Nam’s own: that international quality can be reached here, and that people will come for it.',
      vi: 'Bảo đảm chất lượng, giáo dục xuyên quốc gia, chuyển đổi số, Study UK và cựu du học sinh trông như năm mảng việc. Đọc cùng nhau, đó là một ván cược duy nhất, và là của chính Việt Nam: chất lượng quốc tế có thể đạt được ngay tại đây, và mọi người sẽ tìm đến vì điều đó.',
    },
  },

  {
    id: 'discovery',
    n: 6,
    color: '#5B2D90',
    ink: '#FFFFFF',
    title: { en: 'A world where curiosity has a career', vi: 'Nơi sự tò mò trở thành sự nghiệp' },
    short: { en: 'Curiosity has a career', vi: 'Tò mò thành sự nghiệp' },
    imagine: {
      en: 'What if the next breakthrough had her name on it?',
      vi: 'Sẽ thế nào nếu phát kiến đột phá tiếp theo mang tên cô ấy?',
    },
    imagineSub: {
      en: 'And the lab was here.',
      vi: 'Và phòng thí nghiệm ở ngay đây.',
    },
    visions: [
      {
        en: 'A flood-warning model built in a Vietnamese lab is the one other deltas borrow.',
        vi: 'Một mô hình cảnh báo lũ xây dựng trong phòng thí nghiệm Việt Nam là mô hình mà các vùng châu thổ khác mượn dùng.',
      },
      {
        en: 'A first-year PhD has two mentors: one down the corridor, one seven time zones away.',
        vi: 'Một nghiên cứu sinh năm nhất có hai người hướng dẫn: một người ở cuối hành lang, một người cách bảy múi giờ.',
      },
      {
        en: 'On the funding panel, half the reviewers are women. Nobody remarks on it.',
        vi: 'Trong hội đồng xét tài trợ, một nửa người phản biện là phụ nữ. Không ai thấy đó là chuyện lạ.',
      },
    ],
    happeningLead: {
      en: 'Researchers at the start of their careers are finding mentors, partners and funding — many of them women.',
      vi: 'Những nhà nghiên cứu ở chặng đầu sự nghiệp đang tìm được người hướng dẫn, đối tác và tài trợ — nhiều người trong số họ là phụ nữ.',
    },
    stories: [
      {
        title: { en: 'Mentored by the diaspora', vi: 'Được trí thức Việt ở Anh dìu dắt' },
        body: {
          en: 'Nearly 80 early-career researchers from Vietnamese universities — 64 per cent of them women — were mentored and coached by a professional network of the Vietnamese Intellectuals Society in the UK. Five collaborative UK–Viet Nam projects won funding as a result.',
          vi: 'Gần 80 nhà nghiên cứu trẻ từ các trường đại học Việt Nam — 64% là nữ — được mạng lưới chuyên gia của Hội Trí thức Việt Nam tại Vương quốc Anh hướng dẫn và huấn luyện. Kết quả: năm dự án hợp tác Anh–Việt đã giành được tài trợ.',
        },
        projects: ['mentorship-talent'],
        src: [19],
      },
      {
        title: { en: 'Ten research partnerships on the problems of our time', vi: 'Mười quan hệ đối tác nghiên cứu về những vấn đề của thời đại' },
        body: {
          en: 'Ten UK–Viet Nam partnerships were awarded Research Collaboration Grants; five more projects are strengthening interdisciplinary research capacity. 29 universities and organisations are taking part.',
          vi: 'Mười quan hệ đối tác Anh–Việt được trao Tài trợ Hợp tác Nghiên cứu; năm dự án khác đang tăng cường năng lực nghiên cứu liên ngành. 29 trường đại học và tổ chức tham gia.',
        },
        projects: ['ispf-grants', 'ispf-capacity'],
        src: [29],
      },
      {
        title: { en: 'Twenty officials study how to judge good science', vi: 'Hai mươi cán bộ học cách đánh giá khoa học tốt' },
        body: {
          en: 'Leaders from seven ministries and offices and three provinces — Cao Bang, Quang Ngai and Lam Dong — spent ten days at Portsmouth, UCL and Middlesex studying the UK’s Research Excellence Framework. All of them said it met or exceeded expectations.',
          vi: 'Lãnh đạo từ bảy bộ, cơ quan và ba tỉnh — Cao Bằng, Quảng Ngãi, Lâm Đồng — dành mười ngày tại Portsmouth, UCL và Middlesex để tìm hiểu Khung Đánh giá Nghiên cứu Xuất sắc của Anh. Tất cả cho biết chương trình đáp ứng hoặc vượt kỳ vọng.',
        },
        projects: ['ispf-study-tour'],
        photo: 'lab-visit',
        caption: { en: 'Laboratory visit during the UK study tour', vi: 'Tham quan phòng thí nghiệm trong chuyến học tập tại Anh' },
        src: [30],
      },
      {
        title: { en: 'Women in STEM — and in the curriculum', vi: 'Phụ nữ trong STEM — và trong chương trình học' },
        body: {
          en: 'Five Vietnamese students won Women in STEM scholarships in 2024. Three partnership projects developed gender-based curricula for trainee teachers, supporting the Ministry’s Action Plan 49 for the progress of women.',
          vi: 'Năm sinh viên Việt Nam giành học bổng Phụ nữ trong STEM năm 2024. Ba dự án đối tác xây dựng chương trình có lồng ghép giới cho giáo sinh, hỗ trợ Kế hoạch hành động 49 vì sự tiến bộ của phụ nữ của Bộ.',
        },
        projects: ['scholarships', 'gender-curricula'],
        src: [19, 26],
      },
    ],
    stats: [
      { value: 80, prefix: '~', label: { en: 'early-career researchers mentored', vi: 'nhà nghiên cứu trẻ được hướng dẫn' }, evidence: 'output', src: 19, viz: 'ring', pct: 64, pctLabel: { en: 'are women', vi: 'là nữ' } },
      { value: 5, label: { en: 'collaborative UK–Viet Nam projects funded after mentoring', vi: 'dự án hợp tác Anh–Việt được tài trợ sau chương trình hướng dẫn' }, evidence: 'outcome', src: 19 },
      { value: 1.4, prefix: '£', suffix: 'm', decimals: 1, label: { en: 'International Science Partnerships Fund contribution', vi: 'đóng góp từ Quỹ Đối tác Khoa học Quốc tế' }, evidence: 'activity', src: 29 },
      { value: 29, label: { en: 'UK and Viet Nam universities and organisations in research partnerships', vi: 'trường đại học và tổ chức Anh, Việt Nam tham gia hợp tác nghiên cứu' }, evidence: 'output', src: 29 },
    ],
    statsNote: {
      en: 'Funding won is the one hard outcome here. Research results from the ten partnerships are still to come.',
      vi: 'Việc giành được tài trợ là kết quả cụ thể duy nhất ở đây. Kết quả nghiên cứu từ mười quan hệ đối tác vẫn đang ở phía trước.',
    },
    people: [
      {
        name: 'Associate Professor Dr Tran Van Nghia',
        role: { en: 'Deputy Director, Viet Nam Institute of Science, Technology and Innovation — on the UK study tour', vi: 'Phó Viện trưởng Viện Khoa học, Công nghệ và Đổi mới sáng tạo Việt Nam — về chuyến học tập tại Anh' },
        quote: {
          en: 'With the knowledge gained during our time in the UK, we will review the evaluation criteria for scientific and technological organisations to supplement the criteria for assessing research outcomes.',
          vi: 'Với những kiến thức thu được trong thời gian ở Anh, chúng tôi sẽ rà soát tiêu chí đánh giá các tổ chức khoa học và công nghệ để bổ sung tiêu chí đánh giá kết quả nghiên cứu.',
        },
        photo: 'study-tour',
        src: 30,
      },
      {
        name: 'Nearly 80 early-career researchers',
        role: {
          en: 'PhD holders in the first five years of their careers at Vietnamese universities; 64 per cent are women. The report does not name them — their stories are the ones this chapter most needs.',
          vi: 'Các tiến sĩ trong năm năm đầu sự nghiệp tại các trường đại học Việt Nam; 64% là nữ. Báo cáo không nêu tên họ — câu chuyện của họ là điều chương này cần nhất.',
        },
        src: 19,
      },
      {
        name: 'The Vietnamese Intellectuals Society in the UK',
        role: {
          en: 'Vietnamese scientists based in the UK who mentored researchers at home and hosted government delegates — the connective tissue of this world.',
          vi: 'Những nhà khoa học Việt Nam đang làm việc tại Anh, người đã hướng dẫn các nhà nghiên cứu trong nước và đón tiếp đoàn cán bộ — sợi dây kết nối của thế giới này.',
        },
        src: 30,
      },
    ],
    becoming: {
      en: 'We’re becoming a Vietnam where asking a good question is a way to make a living.',
      vi: 'Chúng ta đang trở thành một Việt Nam nơi đặt ra một câu hỏi hay cũng là một nghề để sống.',
    },
    pledge: {
      en: 'By 2030, I want to live in a Vietnam where a young scientist can build a research career without leaving.',
      vi: 'Đến năm 2030, tôi muốn sống trong một Việt Nam nơi nhà khoa học trẻ có thể xây sự nghiệp nghiên cứu mà không cần rời đi.',
    },
    fact: {
      en: 'Already happening: nearly 80 early-career researchers — 64 per cent of them women — were mentored by Vietnamese scientists based in the UK.',
      vi: 'Đang diễn ra: gần 80 nhà nghiên cứu trẻ — 64% là nữ — được các nhà khoa học Việt Nam tại Anh hướng dẫn.',
    },
    factSrc: 19,
    motion: {
      en: 'Points become a network. Isolated nodes drift; when two come close a line forms and holds. Over time, single points turn into a connected structure.',
      vi: 'Điểm thành mạng lưới. Các nút đơn lẻ trôi đi; khi hai nút đến gần, một đường nối hình thành và giữ lại. Theo thời gian, những điểm riêng lẻ trở thành một cấu trúc liên kết.',
    },
    rationale: {
      en: 'The science funding, the mentoring programme, the Women in STEM scholarships and the gender-curriculum projects sit in four different sections of the report. They describe one pipeline: who gets to become a researcher in Viet Nam, and whether they can stay one.',
      vi: 'Tài trợ khoa học, chương trình hướng dẫn, học bổng Phụ nữ trong STEM và các dự án chương trình lồng ghép giới nằm ở bốn phần khác nhau của báo cáo. Chúng mô tả cùng một dòng chảy: ai được trở thành nhà nghiên cứu ở Việt Nam, và họ có thể tiếp tục con đường ấy hay không.',
    },
  },
];

export const worldById = Object.fromEntries(worlds.map((w) => [w.id, w])) as Record<string, World>;
