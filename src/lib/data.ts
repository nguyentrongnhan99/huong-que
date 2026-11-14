export type Product = {
  slug: string; name: string; scent: string; region: string; occasion: string;
  price: number; image: string; description: string; tag?: string; sample?: boolean; samplePrice?: number;
};
export type ScentStory = { name: string; title: string; story: string; image: string };

export const products: Product[] = [
  { slug: 'hoa-sua-ha-noi', name: 'Mùa hoa sữa', scent: 'Hoa sữa', region: 'Miền Bắc', occasion: 'Sinh nhật', price: 690000, samplePrice: 79000, image: 'photo-1603006905003-be475563bc59', description: 'Một làn hương dịu và sâu, gợi con đường Hà Nội vào mùa thu và những buổi tối đi bộ thật chậm.', tag: 'Bán chạy', sample: true },
  { slug: 'bo-ket-mai-toc-ba', name: 'Mái tóc của bà', scent: 'Bồ kết', region: 'Miền Bắc', occasion: 'Tặng gia đình', price: 720000, samplePrice: 79000, image: 'photo-1602874801007-bd458bb1b8b6', description: 'Mùi bồ kết mộc mạc, ấm áp như gian bếp nhỏ và mái tóc thơm của bà sau một buổi gội đầu.', sample: true },
  { slug: 'sen-ben-nuoc', name: 'Sen bên nước', scent: 'Hoa sen', region: 'Miền Bắc', occasion: 'Tân gia', price: 650000, samplePrice: 79000, image: 'photo-1603006905003-be475563bc59', description: 'Nốt sen thanh khiết đưa ta về mặt hồ yên ả, nơi buổi sớm bắt đầu bằng một khoảng lặng.', sample: true },
  { slug: 'tram-chieu-tet', name: 'Chiều ba mươi', scent: 'Trầm hương', region: 'Miền Trung', occasion: 'Tặng gia đình', price: 790000, samplePrice: 79000, image: 'photo-1602523961358-f9f03dd557db', description: 'Trầm hương ấm và tĩnh, gợi khoảnh khắc cả nhà quây quần chờ giao thừa.', sample: true },
  { slug: 'com-mua-thu', name: 'Cốm đầu mùa', scent: 'Cốm non', region: 'Miền Bắc', occasion: 'Sinh nhật', price: 680000, samplePrice: 79000, image: 'photo-1500382017468-9049fed747ef', description: 'Hương cốm xanh non, ngọt nhẹ như gói cốm đầu mùa trong chiếc lá sen.', sample: true },
  { slug: 'buoi-vuon-nha', name: 'Vườn bưởi tháng ba', scent: 'Hoa bưởi', region: 'Miền Nam', occasion: 'Tặng người thương', price: 710000, samplePrice: 79000, image: 'photo-1490750967868-88aa4486c946', description: 'Hoa bưởi trắng dịu, thanh thoát như một buổi trưa yên bình bên hiên nhà.', sample: true },
];

export const scents: ScentStory[] = [
  { name: 'Hoa sữa', title: 'Mùa thu Hà Nội', story: 'Có những mùa thu chỉ cần một cơn gió thoảng là ký ức tự tìm đường trở lại. Hoa sữa trong Hương Quê được làm dịu, để căn phòng thơm như một con phố cũ lúc lên đèn.', image: 'photo-1470252649378-9c29740c9fa8' },
  { name: 'Bồ kết', title: 'Mái tóc của bà', story: 'Mùi bồ kết trên mái tóc dài, tiếng nước sôi lục bục và chiếc lược gỗ. Một hương thơm thân thuộc, ấm áp như căn nhà luôn có người chờ ta về.', image: 'photo-1513519245088-0e12902e5a38' },
  { name: 'Trầm hương', title: 'Chiều ba mươi Tết', story: 'Nén trầm chậm cháy trong buổi chiều cuối năm. Hương gỗ sâu lắng giữ lại cảm giác sum vầy, bình an và biết ơn những điều đã qua.', image: 'photo-1602523961358-f9f03dd557db' },
  { name: 'Hoa sen', title: 'Sớm bên mặt hồ', story: 'Hương sen thanh khiết gợi mặt nước tĩnh lặng trong sương sớm. Một khoảng thở nhẹ nhàng giữa nhịp sống nhiều vội vã.', image: 'photo-1470252649378-9c29740c9fa8' },
  { name: 'Cốm non', title: 'Gói mùa thu trong lá', story: 'Cốm xanh thơm dịu, thoảng vị ngọt của lúa non. Hương thơm nhỏ bé khiến ta nhớ một mùa thu trong trẻo.', image: 'photo-1500382017468-9049fed747ef' },
  { name: 'Hoa bưởi', title: 'Tháng ba qua hiên', story: 'Những chùm hoa trắng thơm nồng bên hiên nhà, báo hiệu tháng ba đã về. Hương bưởi trong trẻo và đầy sức sống.', image: 'photo-1490750967868-88aa4486c946' },
];

export const formatPrice = (value: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(value);
export const imageUrl = (id: string, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
