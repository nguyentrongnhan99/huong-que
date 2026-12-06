type EditorialStory = {
  slug: string;
  title: string;
  tagline: string;
  paragraphs: readonly string[];
  image: string;
};

type StoryCollection = EditorialStory & { stories: readonly EditorialStory[] };

export const storyCollections: readonly StoryCollection[] = [
  {
    slug: "nep-nha-xua",
    title: "Nếp Nhà Xưa",
    tagline: "Hương thân thuộc từ những điều bình dị",
    paragraphs: [
      "Mái ngói nhuốm màu thời gian, gian bếp thơm mùi bồ kết, ấm trà bên hiên và những tấm chăn được hong qua một ngày đầy nắng. Nếp nhà Việt được vun vén từ những điều nhỏ bé như thế, chẳng cầu kỳ mà đủ đầy thương yêu.",
      "Nếp Nhà Xưa mang theo những mùi hương thân thuộc của đời sống gia đình Việt, nơi bình yên đôi khi chỉ là được ngồi xuống trong một căn nhà có người chờ mình."
    ],
    image: "/mien-huong/stories/nep-nha-xua.webp",
    stories: [
      {
        slug: "huong-toc-nguoi-thuong",
        title: "Hương tóc người thương",
        tagline: "Một mùi hương, muôn điều thương mến",
        paragraphs: [
          "Chiều cuối tuần, bà nhóm bếp, nướng những quả bồ kết đen bóng rồi đun cùng vỏ bưởi và vài nhánh hương nhu hái sau vườn. Hương bưởi thanh mát quyện cùng mùi bồ kết nướng, thoảng qua làn khói mỏng từ gian bếp nhỏ.",
          "Mẹ ngồi hong tóc bên hiên, đôi tay chậm rãi gỡ từng lọn tóc rối. Tôi ngồi cạnh, líu lo kể những chuyện vụn vặt ở trường.",
          "Năm tháng đi qua, mái tóc mẹ dần điểm bạc. Chỉ có hương bồ kết vẫn dịu dàng như những buổi chiều năm ấy, mang theo sự chăm chút lặng thầm của những người thương."
        ],
        image: "/mien-huong/stories/huong-toc-nguoi-thuong.webp"
      },
      {
        slug: "tram-thom-nep-nha",
        title: "Trầm thơm nếp nhà",
        tagline: "Hương trầm ấm một nếp nhà",
        paragraphs: [
          "Chiều ba mươi, mâm ngũ quả đã bày, bánh chưng vừa vớt, cả nhà quây quần trước bàn thờ tổ tiên. Người lớn thành kính thắp hương, trẻ nhỏ chắp tay cầu mong một năm mới bình an.",
          "Làn khói trầm nhẹ nhàng lan khắp gian nhà, quyện cùng hương đàn hương êm dịu và nét ấm nồng của gỗ. Một mùi hương vừa thiêng liêng, vừa thân thuộc.",
          "Dường như phải đến khi nén nhang trầm được thắp lên, Tết mới thực sự về trong nếp nhà Việt."
        ],
        image: "/mien-huong/stories/tram-thom-nep-nha.webp"
      },
      {
        slug: "tra-man",
        title: "Trà mạn",
        tagline: "Hương trà vương trong sớm bình yên",
        paragraphs: [
          "Ngày bé, tôi từng lén nhấp một ngụm trà của ông rồi nhăn mặt vì đắng. Ông cười, bảo cứ thong thả mà uống, vị ngọt còn ở phía sau.",
          "Hương trà xanh chan chát, thoảng chút hoa nhài, theo làn hơi ấm lan qua chiếc bàn gỗ cũ bên hiên nhà còn đọng sương sớm.",
          "Sau này, giữa những ngày tất bật, tôi mới thấm lời ông. Trà cũng như đời, đôi khi phải đủ chậm rãi mới cảm nhận được vị ngọt."
        ],
        image: "/mien-huong/stories/tra-man.webp"
      },
      {
        slug: "vet-nang-hien-nha",
        title: "Vệt nắng hiên nhà",
        tagline: "Gửi chút nắng hiên nhà, gửi cả thương yêu của bà",
        paragraphs: [
          "Tôi từng thắc mắc sao bà cứ thích phơi chăn ngoài hiên, trong khi ngoài sân còn biết bao nhiêu chỗ có nắng. Bà bảo nắng ngoài hiên vừa đủ, chăn thơm mà không bị khô cứng.",
          "Những buổi chiều ở nhà bà thơm một thứ hương rất dễ chịu. Mùi vải sạch quyện với hương hoa cỏ ngoài vườn, phảng phất chút mùi gỗ cũ. Tôi thích nhất lúc phụ bà gấp chăn, bởi thỉnh thoảng lại được bà dúi cho vài viên kẹo rồi dặn đừng ăn trước bữa cơm.",
          "Bây giờ, tôi đã biết tự giặt chăn, tự hong nắng, cũng chẳng cần giấu ai khi ăn kẹo. Vậy mà mỗi lần ngửi thấy mùi chăn mới phơi, tôi vẫn muốn về nhà bà ngủ một đêm."
        ],
        image: "/mien-huong/stories/vet-nang-hien-nha.webp"
      }
    ]
  },
  {
    slug: "huong-nien",
    title: "Hương Niên",
    tagline: "Bốn mùa đi qua, hương thương còn ở lại",
    paragraphs: [
      "Xuân có hương hoa bưởi theo gió vào nhà, hạ có sen thơm giữa những trưa đầy nắng, thu có cốm non gói trong lá biếc, đông có hương gỗ và khói bếp sưởi ấm lòng người.",
      "Mỗi mùa đi qua đều để lại một chút gì đó trong lòng. Có khi là một cuộc gặp gỡ, một chuyến đi, một thức quà quen thuộc hay một buổi chiều bên những người thương.",
      "Hương Niên gom góp hương sắc của bốn mùa Việt Nam, lưu giữ những khoảnh khắc tưởng chừng bình dị mà khiến người ta nhớ mãi."
    ],
    image: "/mien-huong/stories/huong-nien.webp",
    stories: [
      {
        slug: "loc-xuan",
        title: "Lộc xuân",
        tagline: "Hương xuân ghé ngõ, ươm những điều lành.",
        paragraphs: [
          "Sau mấy ngày mưa phùn, khu vườn trước nhà bỗng xanh lên trông thấy. Những chồi non hé mở, cỏ mọc xanh quanh lối đi, cây bưởi bên hàng rào cũng bắt đầu trổ những chùm hoa trắng.",
          "Mẹ hái vài nhành hoa bưởi đặt bên cửa sổ. Hương hoa ngọt thanh theo gió len vào nhà, quyện cùng mùi cỏ cây còn đẫm hơi mưa. Ba đem mấy chậu cây ra sân, vừa tỉa cành vừa tính xem năm nay sẽ trồng thêm cây gì.",
          "Mùa xuân ở quê chẳng cần ai báo trước. Cứ nhìn cây cối đâm chồi, ngửi thấy hương hoa bưởi thoảng trong gió, người ta tự khắc thấy lòng mình háo hức trước những điều sắp đến."
        ],
        image: "/mien-huong/stories/loc-xuan.webp"
      },
      {
        slug: "ha-sang",
        title: "Hạ sang",
        tagline: "Một mùa hè đầy nắng và tiếng cười.",
        paragraphs: [
          "Hè năm mười bảy tuổi, chúng tôi hẹn nhau ra đầm sen chụp ảnh. Đứa mang máy ảnh, đứa mang bánh mì, đứa đội chiếc nón rộng vành trông như sắp đi xa lắm.",
          "Đến nơi, cả bọn mới phát hiện máy ảnh hết pin.",
          "Thế là chúng tôi ngồi ăn bánh bên đầm, ngắm những đóa sen hồng khẽ lay trong gió. Hương sen thanh mát hòa cùng mùi cỏ dưới nắng, đâu đó thoảng hương nhài từ một mái nhà ven đường.",
          "Buổi đi chơi ấy chẳng để lại tấm ảnh nào, vậy mà vẫn là một trong những ngày hè rực rỡ nhất của tôi.",
          "Hạ Sang mang theo nét trong trẻo của buổi trưa ấy, dịu nhẹ và mềm mại như hương nắng còn vương trên áo."
        ],
        image: "/mien-huong/stories/ha-sang.webp"
      },
      {
        slug: "thu-chom",
        title: "Thu chớm",
        tagline: "Gói cả mùa thu trong một chiếc lá sen.",
        paragraphs: [
          "Mỗi độ heo may về, mẹ lại mang từ chợ một gói cốm xanh bọc trong lá sen. Chẳng cần mẹ gọi, hai chị em đã tự giác ngồi chờ bên hiên, háo hức nhìn mẹ tháo sợi rơm vàng, mở từng lớp lá.",
          "Hương lúa non ngọt bùi quyện cùng mùi lá sen thanh mát. Cả nhà vừa nhón từng chút cốm dẻo thơm, vừa chuyện trò trong cái se lạnh dễ chịu của buổi chiều đầu thu.",
          "Mùa thu Hà Nội có biết bao điều để nhớ, nhưng với hai chị em, thu bao giờ cũng bắt đầu từ gói cốm mẹ mang về."
        ],
        image: "/mien-huong/stories/thu-chom.webp"
      },
      {
        slug: "dong-ve",
        title: "Đông về",
        tagline: "Gió đông ngoài ngõ, hơi ấm trong nhà",
        paragraphs: [
          "Những chiều đông rét buốt, cả nhà có thói quen ngồi lại bên bếp lửa sau bữa cơm chiều. Bà đun nồi nước gừng, ba trở mấy thanh củi, lũ trẻ vừa xuýt xoa vì nóng vừa háo hức chờ những củ khoai vùi trong tro chín tới.",
          "Hương quế cay dịu hòa cùng mùi gỗ thông và khói bếp, len lỏi khắp gian nhà. Ngoài hiên, gió lạnh từng cơn. Trong bếp, chẳng ai vội đứng lên, dù nồi nước gừng đã cạn và khoai cũng chẳng còn.",
          "Có lẽ người ta thương những chiều đông không phải vì thích trời lạnh, mà vì cái lạnh khiến mọi người xích lại gần nhau hơn."
        ],
        image: "/mien-huong/stories/dong-ve.webp"
      }
    ]
  },
  {
    slug: "pho-thi",
    title: "Phố Thị",
    tagline: "Chậm một nhịp giữa lòng phố đông.",
    paragraphs: [
      "Thành phố có những buổi sáng thơm mùi cà phê, những con ngõ thức giấc theo tiếng rao của người bán hoa và những chiều tan học ngập hương hoa sữa.",
      "Giữa bao thanh âm náo nhiệt, phố thị vẫn giữ cho mình những nét duyên rất riêng. Chỉ cần bước chậm hơn một chút, ta sẽ nhận ra thành phố mình sống mỗi ngày cũng có biết bao điều đáng thương, đáng nhớ."
    ],
    image: "/mien-huong/stories/pho-thi.webp",
    stories: [
      {
        slug: "ganh-hoa-qua-ngo",
        title: "Gánh hoa qua ngõ",
        tagline: "Có người chở cả một buổi sáng đi qua từng con ngõ",
        paragraphs: [
          "Cô bán hoa có chiếc xe đạp màu xanh đã tróc sơn. Mỗi sáng, cô chở trên xe đủ sắc hoa, từ những nhành ly còn e ấp đến những bó cúc vừa hé nở.",
          "Một hôm, tôi hỏi cô nên mua hoa gì khi chẳng có dịp đặc biệt nào.",
          "Cô cười: “Thì mua cho hôm nay vui hơn một chút.”",
          "Tôi mang về một bó hoa nhỏ, cắm bên khung cửa sổ. Hương ly thanh tao hòa cùng nét dịu nhẹ của hoa cúc, phảng phất mùi lá xanh còn đọng sương.",
          "Căn phòng bỗng trở nên tươi tắn. Và ngày hôm ấy, quả thật cũng vui hơn một chút."
        ],
        image: "/mien-huong/stories/ganh-hoa-qua-ngo.webp"
      },
      {
        slug: "huong-goc-pho",
        title: "Hương góc phố",
        tagline: "Thành phố vội vàng, riêng ly cà phê vẫn thong thả.",
        paragraphs: [
          "Ở góc phố nọ có một quán cà phê nhỏ. Quán chỉ có vài chiếc ghế thấp, mấy chiếc bàn gỗ và tiếng cà phê nhỏ từng giọt qua phin mỗi buổi sáng.",
          "Từ xe nước bên cạnh, hương vỏ cam tươi thoảng qua, hòa cùng mùi cà phê rang đậm đà. Cái thanh mát của cam bergamot cân bằng nét đắng nhẹ của cà phê, để lại chút hương gỗ ấm áp.",
          "Ngoài đường, dòng xe vẫn nối nhau qua những ngã tư. Trong quán, người ta thong thả đọc vài trang báo, trò chuyện đôi câu hay đơn giản là ngồi nhìn phố.",
          "Một ngày của thành phố cứ thế bắt đầu, bên ly cà phê chưa vội uống hết."
        ],
        image: "/mien-huong/stories/huong-goc-pho.webp"
      },
      {
        slug: "hoa-sua-goi-thu",
        title: "Hoa sữa gọi thu",
        tagline: "Có những mùa thu mang tên một người.",
        paragraphs: [
          "Năm cuối cấp, cậu bạn cùng bàn thường đưa tôi về qua con đường có hàng hoa sữa.",
          "Cậu bảo đi đường này gần hơn. Tôi biết thừa đường này xa thêm gần một cây số, nhưng vẫn gật đầu.",
          "Những chiều thu, hai chiếc xe đạp cứ thế song song dưới tán cây. Hương hoa sữa theo gió vương trên tà áo trắng, ngọt ngào mà không quá nồng, mềm như chút xạ hương hòa cùng gỗ trắng.",
          "Đến cuối con đường, cậu thường hỏi:",
          "“Mai vẫn đi đường này nhé?”",
          "Tôi gật đầu.",
          "Tuổi mười tám của chúng tôi có một lời tỏ tình dài suốt cả mùa thu, dù chẳng ai chịu nói ra."
        ],
        image: "/mien-huong/stories/hoa-sua-goi-thu.webp"
      }
    ]
  },
  {
    slug: "tet-sum-vay",
    title: "Tết Sum Vầy",
    tagline: "Hương xuân tìm về, tình thân thêm đầy.",
    paragraphs: [
      "Tết của người Việt bắt đầu từ những điều rất đỗi thân quen. Một cành đào ba mang về từ chợ, một nhành mai vừa hé nụ trước sân, những phiên chợ hoa rộn ràng và nén trầm thơm trong đêm giao thừa.",
      "Dẫu đi qua bao nhiêu mùa xuân, người ta vẫn háo hức trước những ngày cuối năm, vẫn mong được trở về nhà, cùng người thân sửa soạn đón Tết.",
      "Tết Sum Vầy lưu giữ những hương sắc ấy, từ niềm náo nức những ngày giáp Tết đến phút đoàn viên và sự trong trẻo của buổi sớm đầu năm."
    ],
    image: "/mien-huong/stories/tet-sum-vay.webp",
    stories: [
      {
        slug: "dao-hong-don-xuan",
        title: "Đào hồng đón xuân",
        tagline: "Đào hé nụ, xuân ghé nhà",
        paragraphs: [
          "Chiều cuối năm, ba chở một cành đào từ chợ hoa về. Mẹ loay hoay tìm chiếc bình ưng ý, hai chị em tíu tít phụ ba sửa cành, tỉa nụ. Căn nhà đang tất bật dọn dẹp bỗng rộn ràng tiếng cười.",
          "Từ hôm ấy, mỗi sáng thức dậy, cả nhà lại ngắm xem đào đã nở thêm được bao nhiêu bông. Hương hoa đào phảng phất, hòa cùng nét thanh dịu của hoa mận và chút ngọt ngào của trái cây ngày Tết, làm dịu đi cái se lạnh cuối đông.",
          "Dẫu còn vài ngày nữa mới đến giao thừa, sắc đào hồng bên hiên đã mang cả mùa xuân về nhà."
        ],
        image: "/mien-huong/stories/dao-hong-don-xuan.webp"
      },
      {
        slug: "mai-ve-truoc-ngo",
        title: "Mai về trước ngõ",
        tagline: "Mai vàng trước ngõ, niềm vui đầu năm",
        paragraphs: [
          "Ba chăm cây mai suốt mấy tháng, chỉ mong hoa nở đúng dịp Tết. Sáng mùng một, vừa mở cửa, cả nhà đã thấy những cánh mai vàng bung nở dưới ánh nắng xuân.",
          "Mẹ bày bánh mứt, đĩa quýt vàng được đặt ngay ngắn trên bàn. Mọi người xúng xính áo mới, vui vẻ đón những vị khách đầu tiên đến chúc Tết.",
          "Hương mai thanh nhẹ hòa cùng mùi lá non và hương quýt tươi vừa bóc vỏ, mang đến một cảm giác tươi mới, rạng rỡ như nắng xuân phương Nam.",
          "Một năm mới bắt đầu bằng sắc mai vàng, những tiếng cười và bao lời chúc tốt đẹp. Chỉ thế thôi cũng đủ khiến lòng người hân hoan."
        ],
        image: "/mien-huong/stories/mai-ve-truoc-ngo.webp"
      },
      {
        slug: "cho-hoa-ngay-tet",
        title: "Chợ hoa ngày Tết",
        tagline: "Một phiên chợ hoa, cả trời xuân náo nức",
        paragraphs: [
          "Chiều hai mươi tám Tết, cả nhà rủ nhau đi chợ hoa. Ba ngắm những chậu cúc vàng, mẹ lựa từng nhành lay ơn, còn hai chị em cứ mải mê giữa những hàng hoa đủ sắc.",
          "Khắp lối đi, những chiếc xe đạp chở đầy hoa nối nhau qua phố. Hương cúc dịu nhẹ, lay ơn thanh nhã và hoa huệ thơm ngát quyện cùng mùi cành lá tươi, xen giữa tiếng mời chào rộn rã của người mua, người bán.",
          "Lúc ra về, ai cũng ôm trên tay một bó hoa, dù ban đầu mẹ đã dặn chỉ mua vừa đủ.",
          "Chợ hoa cuối năm là thế, người ta đến để mua vài nhành hoa, rồi lúc trở về lại thấy mình mang theo cả không khí Tết."
        ],
        image: "/mien-huong/stories/cho-hoa-ngay-tet.webp"
      },
      {
        slug: "phut-giao-thoi",
        title: "Phút giao thời",
        tagline: "Giữa hai mùa xuân, trọn một niềm sum vầy",
        paragraphs: [
          "Chẳng ai bảo ai, đêm ba mươi, cả nhà đều muốn thức thêm một chút. Bên mâm cúng giao thừa, những chuyện vui buồn suốt một năm được đem ra kể lại, có chuyện khiến mọi người bật cười, có chuyện nghe xong chỉ biết mỉm cười nhìn nhau.",
          "Rồi pháo hoa rực sáng. Ba thắp nén trầm, mẹ khẽ chắp tay. Trong làn khói thơm bảng lảng, chút cay ấm của quế và hương hoa nhài dịu ngọt làm đêm xuân thêm phần ấm cúng.",
          "Thời khắc giao thừa vốn chỉ ngắn ngủi trong vài phút, vậy mà chứa đựng biết bao mong đợi của một năm dài. Người ta có thể cầu chúc nhiều điều, nhưng có lẽ chẳng gì quý hơn việc giao thừa năm sau vẫn được ngồi bên nhau đông đủ như hôm nay."
        ],
        image: "/mien-huong/stories/phut-giao-thoi.webp"
      },
      {
        slug: "som-mung-mot",
        title: "Sớm mùng một",
        tagline: "Đón một sớm mai, gửi muôn lời chúc lành",
        paragraphs: [
          "Tôi thích cái cách một năm mới bắt đầu trong nếp nhà Việt. Không vội vã, không ồn ào, chỉ có tiếng mở cửa đón nắng, tiếng rót trà vào chén và những lời chúc Tết đầu tiên.",
          "Ấm trà sen tỏa hương thanh khiết bên đĩa bánh mứt. Ai đó vừa bóc một quả quýt, làm cái hương tươi mát của vỏ quả lan khắp gian nhà, thoảng cùng chút ngọt dịu của hoa bưởi.",
          "Sáng mùng một, ngay cả những người thường ngày ít nói cũng trở nên ân cần hơn. Chuyện không vui của năm cũ chẳng còn ai nhắc đến, thay vào đó là những lời hỏi han và những dự định mới.",
          "Tôi vẫn luôn yêu buổi sáng ấy, khi mọi người nhìn nhau bằng ánh mắt trìu mến, và một năm còn dài phía trước để những lời chúc tốt đẹp trở thành hiện thực."
        ],
        image: "/mien-huong/stories/som-mung-mot.webp"
      }
    ]
  }
];

export function getEditorialStory(slug: string) {
  for (const collection of storyCollections) {
    const story = collection.stories.find(item => item.slug === slug);
    if (story) return { collection, story };
  }
}
