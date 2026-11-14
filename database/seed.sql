USE huong_que;
SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO products (slug,name,scent,region,occasion,price,sample_price,image,description,tag,sample,active) VALUES
('hoa-sua-ha-noi','Mùa hoa sữa','Hoa sữa','Miền Bắc','Sinh nhật',690000,79000,'photo-1603006905003-be475563bc59','Một làn hương dịu và sâu, gợi con đường Hà Nội vào mùa thu và những buổi tối đi bộ thật chậm.','Bán chạy',1,1),
('bo-ket-mai-toc-ba','Mái tóc của bà','Bồ kết','Miền Bắc','Tặng gia đình',720000,79000,'photo-1602874801007-bd458bb1b8b6','Mùi bồ kết mộc mạc, ấm áp như gian bếp nhỏ và mái tóc thơm của bà sau một buổi gội đầu.',NULL,1,1),
('sen-ben-nuoc','Sen bên nước','Hoa sen','Miền Bắc','Tân gia',650000,79000,'photo-1603006905003-be475563bc59','Nốt sen thanh khiết đưa ta về mặt hồ yên ả, nơi buổi sớm bắt đầu bằng một khoảng lặng.',NULL,1,1),
('tram-chieu-tet','Chiều ba mươi','Trầm hương','Miền Trung','Tặng gia đình',790000,79000,'photo-1602523961358-f9f03dd557db','Trầm hương ấm và tĩnh, gợi khoảnh khắc cả nhà quây quần chờ giao thừa.',NULL,1,1),
('com-mua-thu','Cốm đầu mùa','Cốm non','Miền Bắc','Sinh nhật',680000,79000,'photo-1500382017468-9049fed747ef','Hương cốm xanh non, ngọt nhẹ như gói cốm đầu mùa trong chiếc lá sen.',NULL,1,1),
('buoi-vuon-nha','Vườn bưởi tháng ba','Hoa bưởi','Miền Nam','Tặng người thương',710000,79000,'photo-1490750967868-88aa4486c946','Hoa bưởi trắng dịu, thanh thoát như một buổi trưa yên bình bên hiên nhà.',NULL,1,1)
AS incoming
ON DUPLICATE KEY UPDATE name=incoming.name,scent=incoming.scent,region=incoming.region,occasion=incoming.occasion,price=incoming.price,sample_price=incoming.sample_price,image=incoming.image,description=incoming.description,tag=incoming.tag,sample=incoming.sample,active=incoming.active;

-- Replace this static demo catalog so legacy mojibake rows cannot survive reseeding.
DELETE FROM scent_stories;

INSERT INTO scent_stories (name,title,story,image) VALUES
('Hoa sữa','Mùa thu Hà Nội','Có những mùa thu chỉ cần một cơn gió thoảng là ký ức tự tìm đường trở lại. Hoa sữa trong Hương Quê được làm dịu, để căn phòng thơm như một con phố cũ lúc lên đèn.','photo-1470252649378-9c29740c9fa8'),
('Bồ kết','Mái tóc của bà','Mùi bồ kết trên mái tóc dài, tiếng nước sôi lục bục và chiếc lược gỗ. Một hương thơm thân thuộc, ấm áp như căn nhà luôn có người chờ ta về.','photo-1513519245088-0e12902e5a38'),
('Trầm hương','Chiều ba mươi Tết','Nén trầm chậm cháy trong buổi chiều cuối năm. Hương gỗ sâu lắng giữ lại cảm giác sum vầy, bình an và biết ơn những điều đã qua.','photo-1602523961358-f9f03dd557db'),
('Hoa sen','Sớm bên mặt hồ','Hương sen thanh khiết gợi mặt nước tĩnh lặng trong sương sớm. Một khoảng thở nhẹ nhàng giữa nhịp sống nhiều vội vã.','photo-1470252649378-9c29740c9fa8'),
('Cốm non','Gói mùa thu trong lá','Cốm xanh thơm dịu, thoảng vị ngọt của lúa non. Hương thơm nhỏ bé khiến ta nhớ một mùa thu trong trẻo.','photo-1500382017468-9049fed747ef'),
('Hoa bưởi','Tháng ba qua hiên','Những chùm hoa trắng thơm nồng bên hiên nhà, báo hiệu tháng ba đã về. Hương bưởi trong trẻo và đầy sức sống.','photo-1490750967868-88aa4486c946')
AS incoming
ON DUPLICATE KEY UPDATE title=incoming.title,story=incoming.story,image=incoming.image;

INSERT IGNORE INTO subscriptions (email) VALUES
('huongque-demo01@example.com'),
('huongque-demo02@example.com'),
('huongque-demo03@example.com');

INSERT IGNORE INTO orders (order_code,user_id,customer_name,customer_email,customer_phone,shipping_address,delivery_date,gift_wrap,note,items,total_amount,status,payment_method,created_at) VALUES
('HQ-DEMO-1001',NULL,'Khách mẫu 01','khach01@example.com','0900000001','Địa chỉ demo, Hà Nội',CURRENT_DATE + INTERVAL 4 DAY,1,'Chúc bạn một mùa thu dịu dàng.','[{"name":"Mùa hoa sữa","quantity":1,"price":690000}]',725000,'processing','QR demo',CURRENT_TIMESTAMP - INTERVAL 2 DAY),
('HQ-DEMO-1002',NULL,'Khách mẫu 02','khach02@example.com','0900000002','Địa chỉ demo, Đà Nẵng',CURRENT_DATE + INTERVAL 7 DAY,0,'Gửi chút hương nhà.','[{"name":"Mái tóc của bà","quantity":1,"price":720000}]',720000,'paid','QR demo',CURRENT_TIMESTAMP - INTERVAL 1 DAY),
('HQ-DEMO-1003',NULL,'Khách mẫu 03','khach03@example.com','0900000003','Địa chỉ demo, TP. Hồ Chí Minh',CURRENT_DATE + INTERVAL 3 DAY,1,'Mong căn nhà mới luôn bình an.','[{"name":"Sen bên nước","quantity":1,"price":650000},{"name":"Sample · Chiều ba mươi","quantity":1,"price":79000}]',764000,'shipped','QR demo',CURRENT_TIMESTAMP - INTERVAL 5 HOUR);
