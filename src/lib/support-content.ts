export type SupportBlock = string | string[];
export type SupportGroup = {
  title: string;
  id: string;
  items: { title: string; body: SupportBlock[]; contact?: boolean }[];
};

export const faqIntroduction = "Mỗi thắc mắc đều xứng đáng được lắng nghe. Cùng Miên Hương tìm hiểu thêm về những tầng hương, cách lưu giữ ký ức và hành trình trao gửi yêu thương.";
export const faqContact = "Nếu bạn vẫn còn thắc mắc, xin vui lòng liên hệ Miên Hương để được giải đáp";

export const faqGroups: SupportGroup[] = [
  {
    title: "Sản phẩm", id: "san-pham",
    items: [
      { title: "Nên bắt đầu từ dòng nến nào?", body: [
        "Miên Hương mang đến ba dòng sản phẩm phù hợp với những nhu cầu trải nghiệm khác nhau:",
        [
          "Chạm Hương: Bộ thử ba mùi hương, giúp bạn khám phá và tìm ra mùi hương yêu thích.",
          "Gửi Hương: Nến thơm 180g được thiết kế sẵn theo những chủ đề mang đậm bản sắc và ký ức Việt.",
          "Dệt Hương: Nến thơm 180g được cá nhân hóa từ câu chuyện, sở thích và dấu ấn của riêng bạn.",
        ],
      ] },
      { title: "Chạm Hương có phải là một cây nến ba lớp?", body: [
        "Không. Chạm Hương là bộ thử mùi gồm 3 mẫu nến nhỏ riêng biệt (20g/mẫu), với 3 mùi hương do bạn tự lựa chọn. Bộ sản phẩm giúp bạn trực tiếp trải nghiệm từng mùi hương, khám phá sở thích và tự tin hơn khi lựa chọn nến kích thước lớn thuộc dòng Gửi Hương hoặc Dệt Hương.",
        "Nếu muốn kết hợp nhiều tầng hương trong cùng một hũ nến mang dấu ấn cá nhân, bạn có thể khám phá Dệt Hương.",
      ] },
      { title: "Thời gian cháy của nến là bao lâu?", body: [
        "Thời gian cháy phụ thuộc vào trọng lượng sáp, kích thước nến, loại bấc và điều kiện sử dụng. Mỗi sản phẩm của Miên Hương sẽ có thông tin về thời gian cháy ước tính trong phần mô tả hoặc thông tin đi kèm.",
        "Để nến duy trì chất lượng và cháy ổn định, bạn nên thực hiện theo hướng dẫn sử dụng của từng sản phẩm.",
      ] },
    ],
  },
  {
    title: "Cá nhân hóa & Dệt Hương", id: "ca-nhan-hoa",
    items: [
      { title: "Làm thế nào để tùy chỉnh nến thơm?", body: [
        "Bạn chỉ cần truy cập Dệt Hương trên website Miên Hương và thực hiện các bước sau:",
        [
          "Kể câu chuyện: Chia sẻ một kỷ niệm, một người thương hay một khoảnh khắc bạn muốn lưu giữ.",
          "Dệt tầng hương: Khám phá những mùi hương được gợi ý dựa trên câu chuyện của bạn và tùy chỉnh theo sở thích.",
          "Chọn hũ gốm: Lựa chọn màu men và họa tiết mang dấu ấn riêng.",
          "Gửi gắm lời thương: Đặt tên cho ngọn nến, thêm lời nhắn hoặc mã QR lưu giữ thông điệp cá nhân.",
          "Hoàn thiện món quà: Lựa chọn hộp quà, kiểm tra thiết kế và tiến hành đặt hàng.",
        ],
        "Miên Hương sẽ cùng bạn biến những ký ức thân thương thành một ngọn nến mang câu chuyện của riêng mình, dù là để dành tặng bản thân hay gửi trao đến người bạn yêu quý.",
      ] },
      { title: "Ba tầng của Dệt Hương có ý nghĩa gì?", body: [
        "Ba tầng hương của Dệt Hương tượng trưng cho ba chương trong một câu chuyện ký ức:",
        [
          "Tầng đầu – Khởi đầu: Mùi hương mở đầu, đánh thức những ký ức và cảm xúc đầu tiên.",
          "Tầng giữa – Chạm sâu: Mùi hương chủ đạo, thể hiện những cảm xúc và dấu ấn sâu sắc nhất trong câu chuyện của bạn.",
          "Tầng cuối – Lưu dấu: Mùi hương khép lại câu chuyện, để lại dư âm và những điều bạn muốn lưu giữ.",
        ],
        "Khi nến cháy dần, từng tầng hương được khám phá, tựa như từng trang ký ức được mở ra. Thay vì chỉ thưởng thức một mùi hương cố định, bạn có thể trải nghiệm một hành trình cảm xúc được dệt nên từ chính câu chuyện của mình.",
      ] },
      { title: "Mã QR trên hũ nến mở nội dung gì?", body: [
        "Mã QR của Dệt Hương mở bản ghi âm mà người gửi đã lưu. Lời nhắn viết được gửi riêng trên thiệp.",
        "Người nhận có thể quét mã trên mặt sau hũ hoặc trên nhãn QR rời rồi bấm phát để nghe.",
      ] },
    ],
  },
  {
    title: "Đơn hàng & Vận chuyển", id: "don-hang",
    items: [
      { title: "Quy trình xử lý đơn hàng mất bao lâu?", body: [
        "Đơn trên website hiện dùng để trải nghiệm thanh toán và theo dõi lịch giao mô phỏng. Thời gian dưới đây mô tả quy trình chuẩn bị khi phục vụ đơn thật.",
        "Thời gian xử lý đơn hàng phụ thuộc vào dòng sản phẩm, mức độ cá nhân hóa và yêu cầu thiết kế của bạn.",
        "Đối với Chạm Hương, sản phẩm được chuẩn bị theo các lựa chọn tiêu chuẩn. Gửi Hương và Dệt Hương có thể cần thêm thời gian nếu có yêu cầu tùy chỉnh hoặc đóng gói đặc biệt.",
        "Sau khi tiếp nhận đơn hàng, Miên Hương sẽ xác nhận thông tin, thống nhất các yêu cầu cá nhân hóa và thông báo thời gian chuẩn bị dự kiến trước khi tiến hành thực hiện.",
        "Thời gian vận chuyển được tính riêng tùy theo địa chỉ nhận hàng và đơn vị giao hàng.",
      ] },
      { title: "Tôi có thể yêu cầu giao hàng hỏa tốc không?", body: [
        "Với đơn thật, khả năng giao hỏa tốc phụ thuộc vào địa chỉ, tình trạng sản phẩm và tiến độ chuẩn bị. Đơn trải nghiệm chỉ ghi nhận lịch giao dự kiến.",
        "Trong đơn trải nghiệm, bạn có thể chọn cách giao và ngày nhận dự kiến ở bước đặt hàng.",
        "Đối với sản phẩm cá nhân hóa, thời gian giao hàng hỏa tốc không bao gồm thời gian chế tác sản phẩm.",
      ] },
    ],
  },
  {
    title: "Sử dụng & Bảo quản", id: "bao-quan",
    items: [
      { title: "Nến thơm có an toàn không?", body: [
        "Nến thơm Miên Hương được chế tác từ sáp đậu nành, hướng đến trải nghiệm hương thơm dễ chịu. Gửi Hương và Dệt Hương sử dụng hũ gốm Bát Tràng. Bộ thử Chạm Hương sử dụng hũ nhôm.",
        "Để đảm bảo an toàn trong quá trình sử dụng, bạn nên:",
        [
          "Đặt nến trên bề mặt phẳng, chắc chắn và chịu nhiệt.",
          "Giữ nến tránh xa vật liệu dễ cháy, trẻ em và thú cưng.",
          "Không để nến cháy khi không có người giám sát.",
          "Sử dụng nến trong không gian thông thoáng.",
          "Tuân thủ hướng dẫn sử dụng đi kèm sản phẩm.",
        ],
        "Nếu cảm thấy khó chịu hoặc nhạy cảm với hương thơm, bạn nên ngừng sử dụng và thông gió không gian.",
      ] },
      { title: "Làm thế nào để bảo quản nến?", body: [
        "Để duy trì chất lượng sáp và hương thơm, bạn nên bảo quản nến ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và nguồn nhiệt cao.",
        "Khi không sử dụng, hãy đậy nắp sau khi nến đã nguội hoàn toàn để hạn chế bụi bẩn và tác động từ môi trường.",
        "Ngoài ra, nên cắt bấc còn khoảng 5 mm trước mỗi lần thắp để hỗ trợ ngọn lửa cháy ổn định và hạn chế khói đen.",
      ] },
      { title: "Làm thế nào để biết nến đã hết hạn?", body: [
        "Chất lượng nến thơm có thể thay đổi theo thời gian và điều kiện bảo quản. Một số dấu hiệu cần lưu ý bao gồm hương thơm thay đổi bất thường, sáp có biểu hiện biến chất hoặc bấc không còn hoạt động bình thường.",
        "Nếu nhận thấy những dấu hiệu này, bạn nên ngừng sử dụng sản phẩm và liên hệ với Miên Hương để được tư vấn.",
        "Để đảm bảo chất lượng trải nghiệm, hãy tham khảo thời gian sử dụng khuyến nghị được cung cấp cùng sản phẩm.",
        "Ở CUỐI FAQ CÓ THÊM DÒNG:",
      ] },
    ],
  },
];

export const policyGroups: SupportGroup[] = [
  {
    title: "Bảo mật", id: "bao-mat",
    items: [
      { title: "1. Cam kết bảo mật", body: [
        "Miên Hương coi trọng quyền riêng tư của khách hàng và trân trọng từng câu chuyện, ký ức mà bạn gửi gắm. Chính sách này giải thích cách chúng tôi thu thập, sử dụng, lưu trữ và bảo vệ thông tin cá nhân khi bạn truy cập website, đặt hàng hoặc sử dụng dịch vụ cá nhân hóa.",
      ] },
      { title: "2. Thông tin chúng tôi thu thập", body: [
        "Miên Hương có thể thu thập các loại thông tin sau:",
        [
          "Thông tin cá nhân: Họ tên, email, số điện thoại và địa chỉ giao hàng.",
          "Thông tin giao dịch: Sản phẩm đã chọn, lịch sử đơn hàng, phương thức và trạng thái thanh toán.",
          "Thông tin cá nhân hóa: Câu chuyện, tên ngọn nến, lời nhắn, bản ghi âm và các lựa chọn thiết kế.",
          "Thông tin kỹ thuật: Thiết bị, trình duyệt, cookies và dữ liệu tương tác với website.",
        ],
      ] },
      { title: "3. Mục đích sử dụng thông tin", body: [
        "Thông tin được sử dụng nhằm:",
        [
          "Xác nhận, xử lý và giao đơn hàng.",
          "Thực hiện sản phẩm theo yêu cầu cá nhân hóa.",
          "Hỗ trợ khách hàng và giải quyết khiếu nại.",
          "Cải thiện chất lượng sản phẩm và trải nghiệm website.",
          "Gửi thông tin ưu đãi khi khách hàng đồng ý.",
          "Thực hiện các nghĩa vụ theo quy định pháp luật.",
        ],
      ] },
      { title: "4. Bảo mật câu chuyện và nội dung cá nhân hóa", body: [
        "Những câu chuyện, lời nhắn và bản ghi âm bạn gửi đến Miên Hương được sử dụng trong phạm vi thực hiện dịch vụ đã yêu cầu.",
        "Miên Hương không tự ý công khai, sử dụng cho mục đích quảng cáo hoặc huấn luyện hệ thống AI khi chưa có sự đồng ý phù hợp của bạn.",
        "Việc sử dụng dịch vụ Dệt Hương không đồng nghĩa với việc đồng ý chia sẻ câu chuyện cá nhân lên cộng đồng Miên Hương.",
      ] },
      { title: "5. Chia sẻ thông tin với bên thứ ba", body: [
        "Miên Hương không bán thông tin cá nhân của khách hàng. Thông tin chỉ được chia sẻ trong phạm vi cần thiết với các đơn vị vận chuyển, thanh toán, chế tác và cung cấp hạ tầng công nghệ hoặc theo yêu cầu hợp pháp của cơ quan có thẩm quyền.",
      ] },
      { title: "6. Lưu trữ và bảo vệ thông tin", body: [
        "Miên Hương áp dụng các biện pháp kỹ thuật và quản lý phù hợp nhằm hạn chế nguy cơ truy cập, sử dụng hoặc tiết lộ thông tin trái phép.",
        "Dữ liệu được lưu trữ trong thời gian cần thiết để cung cấp dịch vụ, giải quyết các vấn đề liên quan đến giao dịch và thực hiện nghĩa vụ pháp lý.",
      ] },
      { title: "7. Quyền của khách hàng", body: [
        "Khách hàng có quyền yêu cầu truy cập, chỉnh sửa, xóa hoặc hạn chế xử lý thông tin cá nhân; rút lại sự đồng ý và từ chối nhận thông tin quảng cáo trong phạm vi pháp luật cho phép.",
      ] },
      { title: "8. Cookies", body: [
        "Website có thể sử dụng cookies để duy trì phiên đăng nhập và lưu tùy chọn phù hợp. Bạn có thể quản lý cookie và dữ liệu trang web trong trình duyệt.",
      ] },
    ],
  },
  {
    title: "Điều khoản", id: "dieu-khoan",
    items: [
      { title: "1. Phạm vi áp dụng", body: [
        "Các điều khoản này áp dụng đối với khách hàng truy cập, đăng ký tài khoản, đặt hàng hoặc sử dụng các dịch vụ được cung cấp trên website Miên Hương.",
      ] },
      { title: "2. Thông tin sản phẩm", body: [
        "Miên Hương nỗ lực cung cấp thông tin chính xác về thành phần, trọng lượng, mùi hương, thiết kế, giá bán và hướng dẫn sử dụng sản phẩm.",
        "Do đặc tính của sản phẩm thủ công, màu men và họa tiết trên hũ gốm thực tế có thể có sự khác biệt nhỏ so với hình ảnh hiển thị trên website.",
      ] },
      { title: "3. Trách nhiệm của khách hàng", body: [
        "Khách hàng có trách nhiệm:",
        [
          "Cung cấp thông tin đặt hàng chính xác và đầy đủ.",
          "Kiểm tra thông tin sản phẩm trước khi xác nhận đơn hàng.",
          "Bảo mật thông tin tài khoản cá nhân.",
          "Tuân thủ hướng dẫn sử dụng và bảo quản sản phẩm.",
          "Không sử dụng website cho các mục đích trái pháp luật hoặc xâm phạm quyền lợi của người khác.",
        ],
      ] },
      { title: "4. Trách nhiệm của Miên Hương", body: [
        "Miên Hương có trách nhiệm cung cấp thông tin minh bạch, thực hiện đơn hàng theo nội dung đã xác nhận, bảo vệ thông tin cá nhân và tiếp nhận các yêu cầu hỗ trợ của khách hàng.",
        "Trong trường hợp không thể thực hiện đơn hàng theo thỏa thuận, Miên Hương sẽ thông báo và đề xuất phương án xử lý phù hợp.",
      ] },
      { title: "5. Quyền sở hữu trí tuệ", body: [
        "Tên thương hiệu, logo, hình ảnh, nội dung và thiết kế thuộc quyền sở hữu hoặc quyền sử dụng hợp pháp của Miên Hương được bảo vệ theo quy định pháp luật.",
        "Khách hàng vẫn giữ quyền đối với những câu chuyện, lời nhắn, hình ảnh và bản ghi âm do mình sáng tạo hoặc sở hữu hợp pháp.",
      ] },
      { title: "6. Nội dung cộng đồng", body: [
        "Khách hàng có thể chia sẻ trải nghiệm, đánh giá và câu chuyện cá nhân trên các khu vực cộng đồng được cung cấp.",
        "Miên Hương có quyền kiểm duyệt nội dung vi phạm pháp luật, xâm phạm quyền riêng tư, chứa thông tin sai lệch hoặc gây tổn hại đến người khác.",
      ] },
      { title: "7. Giải quyết tranh chấp", body: [
        "Mọi vấn đề phát sinh được ưu tiên giải quyết thông qua trao đổi và thương lượng trên tinh thần thiện chí, tôn trọng quyền lợi của các bên.",
        "Nếu không đạt được thỏa thuận, tranh chấp sẽ được giải quyết theo quy định pháp luật Việt Nam.",
      ] },
      { title: "8. Thay đổi điều khoản", body: [
        "Miên Hương có thể cập nhật điều khoản nhằm phù hợp với hoạt động kinh doanh và quy định pháp luật. Các thay đổi sẽ được công bố trên website và không làm giảm quyền lợi hợp pháp của khách hàng đối với những giao dịch đã xác lập.",
      ] },
    ],
  },
  {
    title: "Thanh toán", id: "thanh-toan",
    items: [
      { title: "1. Quy trình đặt hàng", body: [
        "Khách hàng có thể đặt mua sản phẩm thuộc các dòng Chạm Hương, Gửi Hương hoặc tự thiết kế ngọn nến tại Dệt Hương.",
        "Trước khi xác nhận đơn hàng, khách hàng cần kiểm tra thông tin sản phẩm, thiết kế, số lượng, địa chỉ nhận hàng và tổng chi phí.",
      ] },
      { title: "2. Phương thức thanh toán", body: [
        "Ở bản demo, khách có thể chọn phương thức dưới đây rồi kiểm tra kết quả thanh toán thử nghiệm:",
        [
          "Thanh toán qua mã QR thử nghiệm.",
          "Chuyển khoản ngân hàng mô phỏng.",
          "Ví điện tử mô phỏng.",
        ],
        "Các phương thức trên chạy bằng dữ liệu thử nghiệm. Website không thu tiền hay yêu cầu thông tin ngân hàng.",
      ] },
      { title: "3. Thanh toán sản phẩm cá nhân hóa", body: [
        "Đối với Dệt Hương, khách hàng cần xác nhận thiết kế và thanh toán toàn bộ giá trị sản phẩm trước khi Miên Hương bắt đầu chế tác.",
        "Điều này giúp đảm bảo nguyên vật liệu và các công đoạn thực hiện riêng theo yêu cầu của từng khách hàng.",
      ] },
      { title: "4. Giá bán và chi phí phát sinh", body: [
        "Tất cả giá bán được hiển thị bằng Việt Nam đồng (VNĐ).",
        "Chi phí vận chuyển, phụ phí cá nhân hóa, hộp quà và các dịch vụ bổ sung sẽ được hiển thị trước khi khách hàng xác nhận thanh toán.",
        "Miên Hương không tự ý phát sinh chi phí ngoài những khoản đã được khách hàng đồng ý.",
      ] },
      { title: "5. Ưu đãi và mã giảm giá", body: [
        "Các chương trình ưu đãi được áp dụng theo thời gian, đối tượng và điều kiện cụ thể được công bố trên website.",
        "Mã giảm giá không được quy đổi thành tiền mặt. Khả năng kết hợp nhiều ưu đãi phụ thuộc vào điều kiện của từng chương trình.",
      ] },
      { title: "6. An toàn thanh toán", body: [
        "Miên Hương không yêu cầu khách hàng cung cấp mật khẩu ngân hàng, mã OTP hoặc thông tin xác thực giao dịch qua cuộc gọi hay tin nhắn.",
        "Nếu phát hiện giao dịch bất thường, khách hàng nên liên hệ ngay với Miên Hương và đơn vị cung cấp dịch vụ thanh toán để được hỗ trợ.",
      ] },
    ],
  },
  {
    title: "Vận chuyển", id: "van-chuyen",
    items: [
      { title: "1. Phạm vi giao hàng", body: [
        "Miên Hương hướng đến giao hàng trên toàn quốc, tùy thuộc vào phạm vi phục vụ của đơn vị vận chuyển.",
        "Khách hàng có thể lựa chọn giao hàng đến địa chỉ của mình hoặc gửi quà trực tiếp đến người thân, bạn bè ở xa.",
      ] },
      { title: "2. Thời gian chuẩn bị đơn hàng", body: [
        "Thời gian chuẩn bị dự kiến:",
        [
          "Chạm Hương: 1–2 ngày làm việc.",
          "Gửi Hương: 1–2 ngày làm việc đối với sản phẩm có sẵn.",
          "Dệt Hương: 3–7 ngày làm việc kể từ khi thiết kế và thanh toán được xác nhận.",
        ],
        "Đối với đơn hàng có yêu cầu đặc biệt hoặc số lượng lớn, Miên Hương sẽ thông báo thời gian hoàn thiện riêng.",
      ] },
      { title: "3. Thời gian vận chuyển", body: [
        "Thời gian giao hàng dự kiến sau khi sản phẩm được bàn giao cho đơn vị vận chuyển:",
        [
          "Nội thành TP. Hồ Chí Minh: 1–2 ngày làm việc.",
          "Các tỉnh, thành phố khác: 2–5 ngày làm việc.",
          "Khu vực vùng sâu, vùng xa và hải đảo: tùy thuộc vào đơn vị vận chuyển.",
        ],
        "Thời gian có thể thay đổi trong các dịp lễ, Tết hoặc do điều kiện khách quan.",
      ] },
      { title: "4. Phí vận chuyển", body: [
        "Phí vận chuyển được xác định dựa trên địa chỉ nhận hàng, khối lượng đơn hàng và hình thức giao hàng.",
        "Chi phí cụ thể sẽ được thông báo trước khi khách hàng xác nhận đặt hàng.",
      ] },
      { title: "5. Giao hàng hỏa tốc", body: [
        "Khách hàng có thể yêu cầu giao hàng hỏa tốc tại các khu vực được hỗ trợ, tùy thuộc vào tình trạng sản phẩm và khả năng phục vụ của đơn vị vận chuyển.",
        "Đối với Dệt Hương, giao hàng hỏa tốc không thay thế thời gian cần thiết để chế tác sản phẩm.",
      ] },
      { title: "6. Gửi quà cho người ở xa", body: [
        "Miên Hương hỗ trợ giao quà trực tiếp đến người nhận theo thông tin do khách hàng cung cấp.",
        "Khách hàng có thể lựa chọn hộp quà, lời nhắn và yêu cầu không hiển thị giá sản phẩm bên trong kiện hàng.",
      ] },
      { title: "7. Đóng gói và bảo vệ sản phẩm", body: [
        "Do đặc tính của hũ gốm, sản phẩm được đóng gói bằng vật liệu bảo vệ phù hợp nhằm hạn chế va đập, nứt vỡ và ảnh hưởng của nhiệt độ trong quá trình vận chuyển.",
      ] },
      { title: "8. Sự cố vận chuyển", body: [
        "Trong trường hợp đơn hàng bị thất lạc, giao nhầm, chậm bất thường hoặc hư hỏng, Miên Hương sẽ phối hợp với đơn vị vận chuyển để xác minh và đưa ra phương án xử lý phù hợp.",
      ] },
    ],
  },
  {
    title: "Đổi trả", id: "doi-tra",
    items: [
      { title: "1. Điều kiện đổi trả", body: [
        "Miên Hương hỗ trợ đổi trả hoặc hoàn tiền trong các trường hợp:",
        [
          "Sản phẩm bị nứt, vỡ hoặc hư hỏng khi nhận hàng.",
          "Sản phẩm có lỗi ảnh hưởng đến chất lượng hoặc khả năng sử dụng an toàn.",
          "Giao sai sản phẩm, mùi hương, thiết kế hoặc số lượng.",
          "Sản phẩm cá nhân hóa không đúng nội dung đã xác nhận.",
          "Thiếu phụ kiện, hộp quà hoặc dịch vụ đã thanh toán.",
          "Mã QR không hoạt động do lỗi thuộc trách nhiệm của Miên Hương.",
        ],
      ] },
      { title: "2. Thời gian tiếp nhận yêu cầu", body: [
        "Khách hàng nên liên hệ trong vòng 48 giờ kể từ khi nhận hàng đối với những vấn đề có thể nhận biết ngay như nứt vỡ, giao sai hoặc thiếu sản phẩm.",
        "Đối với lỗi chất lượng phát sinh trong quá trình sử dụng, Miên Hương sẽ tiếp nhận và xem xét từng trường hợp cụ thể.",
        "Thời hạn trên không làm hạn chế các quyền hợp pháp của người tiêu dùng.",
      ] },
      { title: "3. Các trường hợp không hỗ trợ đổi trả do thay đổi sở thích", body: [
        [
          "Khách hàng thay đổi sở thích về mùi hương sau khi nhận hàng.",
          "Sản phẩm đã qua sử dụng và không có lỗi chất lượng.",
          "Sản phẩm cá nhân hóa đã được thực hiện đúng thiết kế xác nhận.",
          "Sản phẩm hư hỏng do sử dụng hoặc bảo quản không đúng hướng dẫn.",
        ],
        "Những trường hợp trên không loại trừ trách nhiệm của Miên Hương đối với sản phẩm có lỗi hoặc không đúng cam kết.",
      ] },
      { title: "4. Đặc điểm của sản phẩm thủ công", body: [
        "Mỗi chiếc hũ gốm có thể mang những khác biệt nhỏ về sắc men, đường nét và họa tiết.",
        "Những khác biệt tự nhiên này không được xem là lỗi nếu không ảnh hưởng đến công năng, độ an toàn hoặc thiết kế đã thống nhất.",
      ] },
      { title: "5. Quy trình đổi trả", body: [
        [
          "Liên hệ Miên Hương và cung cấp mã đơn hàng.",
          "Mô tả vấn đề, kèm hình ảnh hoặc video nếu có.",
          "Miên Hương tiếp nhận và xác minh thông tin.",
          "Hai bên thống nhất phương án đổi sản phẩm, khắc phục hoặc hoàn tiền.",
          "Miên Hương thực hiện phương án đã xác nhận.",
        ],
        "Video mở hộp được khuyến khích để hỗ trợ xác minh nhưng không phải điều kiện bắt buộc duy nhất để được giải quyết yêu cầu.",
      ] },
      { title: "6. Chi phí đổi trả", body: [
        "Miên Hương chịu chi phí vận chuyển đổi trả đối với các trường hợp lỗi thuộc trách nhiệm của thương hiệu hoặc đơn vị vận chuyển do thương hiệu lựa chọn.",
      ] },
      { title: "7. Chính sách hoàn tiền", body: [
        "Khoản hoàn tiền được thực hiện thông qua phương thức thanh toán ban đầu hoặc phương thức khác được hai bên thống nhất.",
        "Thời gian xử lý dự kiến từ 3–7 ngày làm việc kể từ khi yêu cầu hoàn tiền được chấp thuận.",
      ] },
      { title: "8. Thay đổi và hủy đơn hàng", body: [
        "Khách hàng có thể yêu cầu thay đổi hoặc hủy đơn trước khi sản phẩm được đóng gói hoặc bắt đầu chế tác.",
        "Đối với sản phẩm cá nhân hóa đã được đưa vào quá trình thực hiện, Miên Hương sẽ xem xét dựa trên tiến độ và chi phí thực tế phát sinh, đồng thời thông báo rõ phương án xử lý cho khách hàng.",
      ] },
    ],
  },
  {
    title: "Cá nhân hóa", id: "ca-nhan-hoa",
    items: [
      { title: "1. Phạm vi cá nhân hóa", body: [
        "Dệt Hương cho phép khách hàng sáng tạo ngọn nến mang dấu ấn riêng thông qua câu chuyện, ba tầng hương, màu men, họa tiết hũ gốm, tên ngọn nến, lời nhắn, mã QR và hộp quà.",
        "Các lựa chọn phụ thuộc vào khả năng cung ứng và tính khả thi của từng thiết kế.",
      ] },
      { title: "2. Gợi ý và lựa chọn mùi hương", body: [
        "Miên Hương cung cấp gợi ý mùi hương dựa trên câu chuyện và sở thích mà khách hàng chia sẻ.",
        "Các gợi ý mang tính tham khảo. Khách hàng có quyền điều chỉnh và quyết định phương án cuối cùng trước khi xác nhận đơn hàng.",
      ] },
      { title: "3. Xác nhận thiết kế", body: [
        "Khách hàng cần kiểm tra kỹ các tầng hương, màu men, họa tiết, tên ngọn nến, lời nhắn và nội dung QR trước khi đặt hàng.",
        "Miên Hương sẽ thực hiện sản phẩm dựa trên thiết kế cuối cùng đã được xác nhận.",
        "Nếu sản phẩm không đúng thiết kế do lỗi từ Miên Hương, khách hàng sẽ được hỗ trợ theo chính sách đổi trả.",
      ] },
      { title: "4. Đặc tính của nến ba tầng hương", body: [
        "Ba tầng hương của Dệt Hương tượng trưng cho ba chương trong một câu chuyện ký ức: Khởi đầu, Chạm sâu và Lưu dấu.",
        "Trong quá trình sử dụng, các tầng hương có thể giao thoa tự nhiên. Cường độ và cảm nhận mùi hương phụ thuộc vào không gian, nhiệt độ, cách sử dụng và đặc tính của từng mùi hương.",
      ] },
      { title: "5. Sự khác biệt giữa hình ảnh mô phỏng và sản phẩm thực tế", body: [
        "Hình ảnh thiết kế trên website mang tính mô phỏng. Sắc men, màu sắc và chi tiết thủ công có thể khác biệt nhỏ do ánh sáng, thiết bị hiển thị và quá trình chế tác.",
        "Nếu cần thay đổi đáng kể so với thiết kế đã xác nhận, Miên Hương sẽ thông báo và thống nhất với khách hàng trước khi thực hiện.",
      ] },
      { title: "6. Quyền sở hữu nội dung cá nhân hóa", body: [
        "Khách hàng giữ quyền đối với những câu chuyện, lời nhắn và bản ghi âm do mình sáng tạo hoặc sở hữu hợp pháp.",
        "Miên Hương chỉ sử dụng nội dung trong phạm vi cần thiết để cung cấp dịch vụ đã được yêu cầu.",
        "Khách hàng cần bảo đảm nội dung cung cấp không xâm phạm quyền riêng tư, quyền sở hữu trí tuệ hoặc các quyền hợp pháp của người khác.",
      ] },
      { title: "7. Mã QR và quyền riêng tư", body: [
        "Mã QR Dệt Hương mở bản ghi âm mà người gửi đã lưu và có thể được đặt trên mặt sau hũ hoặc nhãn rời. Lời nhắn viết được gửi riêng trên thiệp.",
        "Nội dung không được mặc định công khai trên website. Tuy nhiên, người có mã QR hoặc đường dẫn tương ứng có thể truy cập nếu nội dung không được thiết lập lớp bảo vệ bổ sung.",
        "Khách hàng không nên đưa mật khẩu, thông tin tài chính hoặc thông tin nhạy cảm vào nội dung QR.",
      ] },
      { title: "8. Thời hạn lưu trữ nội dung QR", body: [
        "Nếu cần biết thời hạn lưu nội dung QR, bạn có thể hỏi Miên Hương trước khi xác nhận đơn.",
        "Khách hàng có thể liên hệ Miên Hương để yêu cầu chỉnh sửa, xóa hoặc hỗ trợ lưu lại nội dung sau khi xác minh quyền quản lý.",
      ] },
      { title: "9. Chia sẻ câu chuyện với cộng đồng", body: [
        "Mỗi ký ức đều đáng được trân trọng. Nếu khách hàng mong muốn chia sẻ câu chuyện của mình với cộng đồng Miên Hương, việc công khai sẽ được thực hiện trên cơ sở đồng ý riêng biệt.",
        "Khách hàng có thể lựa chọn chia sẻ bằng tên thật hoặc dưới hình thức ẩn danh.",
      ] },
    ],
  },
  {
    title: "Liên hệ & Hỗ trợ", id: "lien-he",
    items: [
      { title: "1. Miên Hương luôn lắng nghe", body: [
        "Từ những thắc mắc nhỏ về mùi hương đến những yêu cầu đặc biệt cho món quà của bạn, Miên Hương luôn mong muốn được lắng nghe và đồng hành để mỗi trải nghiệm đều trở nên trọn vẹn.",
      ] },
      { title: "2. Thông tin liên hệ", contact: true, body: [] },
      { title: "3. Phạm vi hỗ trợ", body: [
        "Miên Hương tiếp nhận các yêu cầu liên quan đến:",
        [
          "Tư vấn lựa chọn sản phẩm và mùi hương.",
          "Hỗ trợ thiết kế sản phẩm Dệt Hương.",
          "Tra cứu và điều chỉnh đơn hàng.",
          "Thanh toán và vận chuyển.",
          "Đổi trả và hoàn tiền.",
          "Nội dung cá nhân hóa và mã QR.",
          "Hướng dẫn sử dụng và bảo quản sản phẩm.",
          "Góp ý về chất lượng sản phẩm và dịch vụ.",
        ],
      ] },
      { title: "4. Quy trình tiếp nhận phản hồi", body: [
        "Khi cần hỗ trợ về đơn hàng, khách hàng vui lòng cung cấp mã đơn hàng, thông tin liên hệ và mô tả vấn đề để Miên Hương có thể tiếp nhận và xử lý hiệu quả.",
        "Miên Hương sẽ xác minh thông tin, phản hồi và thống nhất phương án giải quyết phù hợp với từng trường hợp.",
      ] },
      { title: "5. Gửi gắm góp ý", body: [
        "Mỗi lời góp ý là một cơ hội để Miên Hương hoàn thiện hơn. Chúng mình trân trọng mọi chia sẻ chân thành và mong muốn cùng bạn xây dựng những trải nghiệm hương thơm ngày càng ý nghĩa.",
      ] },
    ],
  },
];
