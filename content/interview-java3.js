/* Bộ ôn theo JD BE Java 3+: bất động sản, giữ chỗ và thanh toán đặt cọc. */
window.JAVA3_INTERVIEW = [
  {
    id: 'JD-01', title: 'OOP, SOLID và code dễ thay đổi', lessons: ['J6', 'A5'],
    concepts: 'Encapsulation, abstraction, polymorphism, composition; Controller, Service, Repository; dependency inversion.',
    question: 'Hệ thống hỗ trợ thanh toán qua ngân hàng, ví điện tử và thẻ. Bạn tổ chức code thế nào?',
    answer: 'Định nghĩa interface PaymentGateway với các adapter cho từng đối tác. Service điều phối nghiệp vụ, adapter xử lý giao thức và ánh xạ lỗi của đối tác. Dùng constructor injection để thay adapter khi kiểm thử. Bắt đầu bằng phân lớp rõ ràng; chỉ thêm abstraction khi có nhu cầu thay đổi cụ thể, tránh tạo quá nhiều tầng cho một luồng đơn giản.',
    pitfalls: 'Nhồi SQL, HTTP và quy tắc tính phí trong Controller; hoặc tạo interface cho mọi class mà không giải thích được lợi ích.',
    lab: 'Refactor hàm đặt cọc đang chứa validation, SQL và HTTP. Tách quy tắc tính phí và viết unit test không cần khởi động Spring.',
    acceptance: 'Thay nhà cung cấp thanh toán bằng adapter khác mà không sửa quy tắc tính phí; test được cả thành công và từ chối.'
  },
  {
    id: 'JD-02', title: 'Collections, equals/hashCode và immutability', lessons: ['J5'],
    concepts: 'ArrayList, HashMap, HashSet, TreeMap, ConcurrentHashMap; độ phức tạp; hợp đồng equals/hashCode; khóa bất biến.',
    question: 'Tại sao một object đã cho vào HashSet nhưng sau đó không tìm thấy?',
    answer: 'Nếu sửa trường tham gia hashCode sau khi thêm object, hash mới có thể dẫn đến bucket khác, trong khi phần tử vẫn nằm ở vị trí cũ. Dùng khóa bất biến và giữ equals/hashCode nhất quán. HashMap có thời gian tra cứu kỳ vọng O(1), còn TreeMap O(log n) và hỗ trợ thứ tự. Chọn collection theo thao tác cần dùng, số phần tử và yêu cầu đồng thời.',
    pitfalls: 'Ghi đè equals nhưng bỏ quên hashCode; cho rằng ConcurrentHashMap làm nguyên tử mọi chuỗi thao tác get rồi put.',
    lab: 'Gom giao dịch theo customerId, loại trùng theo transactionId và viết ví dụ làm hỏng tra cứu HashSet bằng một mutable key.',
    acceptance: 'Giải thích được collection đã chọn, độ phức tạp và kết quả trước/sau khi sửa mutable key.'
  },
  {
    id: 'JD-03', title: 'Cấu trúc dữ liệu và thuật toán live coding', lessons: ['J5', 'A5'],
    concepts: 'Big O, hash map, stack/queue, sorting, binary search, two pointers, sliding window và heap. Bổ sung luyện thuật toán ngoài bài hiện có.',
    question: 'Làm sao phát hiện giao dịch trùng, gộp các khoảng lịch xem nhà và tìm K dự án được quan tâm nhất?',
    answer: 'Với giao dịch trùng, duyệt bằng HashSet theo transactionId, thời gian kỳ vọng O(n), bộ nhớ O(n). Với lịch hẹn, sắp xếp theo giờ bắt đầu rồi gộp khoảng giao nhau, O(n log n). Với top K, đếm lượt theo dự án bằng map rồi dùng min-heap kích thước K, O(n + m log k), trong đó m là số dự án khác nhau. Chốt quy tắc giờ giáp ranh và cách xử lý đồng hạng trước khi code.',
    pitfalls: 'Code ngay khi chưa rõ đầu vào; không phân tích bộ nhớ; bỏ qua dữ liệu rỗng, trùng hoặc k lớn hơn số dự án.',
    lab: 'Tự code ba bài trên bằng Java, trình bày cách đơn giản trước rồi cải thiện thuật toán. Mỗi bài tự giới hạn 25 phút.',
    acceptance: 'Có test đầu vào rỗng, một phần tử, trùng hoàn toàn và các trường hợp biên; giải thích được độ phức tạp.'
  },
  {
    id: 'JD-04', title: 'BigDecimal và tiền đặt cọc', lessons: ['J1'],
    concepts: 'Scale, precision, RoundingMode, tính bất biến, equals so với compareTo; phân bổ phần dư.',
    question: 'Vì sao BigDecimal 100.0 và 100.00 có thể không bằng nhau? Chia tiền đặt cọc thành ba đợt thế nào?',
    answer: 'equals xét cả giá trị và scale, còn compareTo so giá trị số học. Khởi tạo từ chuỗi thập phân và xác định quy tắc làm tròn theo sản phẩm. Với 100.000.000 đồng chia ba đợt, lấy phần nguyên 33.333.333 đồng rồi phân bổ một đồng dư: 33.333.334, 33.333.333, 33.333.333. Luôn kiểm tra tổng các phần đúng bằng tiền gốc và gán lại kết quả phép tính vì BigDecimal bất biến.',
    pitfalls: 'Khởi tạo new BigDecimal(double); dùng equals để so giá trị khi scale khác nhau; làm tròn từng đợt rồi để tổng bị thiếu.',
    lab: 'Viết hàm chia tiền thành N đợt, kiểm tra số tiền dương, N hợp lệ và quy tắc làm tròn.',
    acceptance: 'Tổng các đợt bằng tiền gốc; chặn đầu vào âm và N = 0; có test trường hợp chia có dư.'
  },
  {
    id: 'JD-05', title: 'Đa luồng và race condition', lessons: ['J3', 'J5', 'D3'],
    concepts: 'Atomicity, visibility, volatile, synchronized, AtomicInteger, thread pool và giới hạn tài nguyên.',
    question: 'Hai khách cùng đặt một căn hộ, synchronized có giải quyết được không?',
    answer: 'synchronized chỉ điều phối các luồng cùng dùng một monitor trong một JVM. Khi chạy nhiều instance, mỗi JVM có khóa riêng. Database cần bảo vệ quy tắc một căn chỉ có một lượt giữ chỗ hợp lệ bằng cập nhật có điều kiện hoặc khóa phù hợp. volatile giúp visibility nhưng không làm nguyên tử chuỗi đọc-kiểm tra-ghi. Thread pool cần có giới hạn tải và hành vi khi quá tải.',
    pitfalls: 'Cho rằng singleton Spring hoặc synchronized bảo vệ được dữ liệu trên toàn bộ cụm; dùng volatile để sửa lỗi tăng biến đếm không nguyên tử.',
    lab: 'Gửi 100 yêu cầu giữ cùng một căn đồng thời, chạy thử với hai instance ứng dụng dùng chung database.',
    acceptance: 'Chỉ một yêu cầu giữ căn thành công; số booking và trạng thái căn nhất quán sau khi các transaction kết thúc.'
  },
  {
    id: 'JD-06', title: 'Spring IoC, DI, Bean và AOP', lessons: ['S1'],
    concepts: 'Constructor injection, bean lifecycle, bean scope, proxy và self-invocation.',
    question: 'Vì sao gọi một method có @Transactional mà không thấy transaction hoạt động?',
    answer: 'Trong chế độ proxy thông thường, lời gọi nội bộ từ method này sang method khác của cùng object không đi qua proxy. Annotation trên method được gọi nội bộ vì thế không tự tạo transaction mới. Tách trách nhiệm cần transaction sang bean riêng và gọi qua bean đó là một cách sửa. Cũng cần kiểm tra object có do Spring quản lý không, cấu hình transaction và loại proxy đang dùng.',
    pitfalls: 'Tự new Service rồi kỳ vọng Spring áp dụng AOP; coi annotation là cơ chế luôn có hiệu lực ở mọi cách gọi.',
    lab: 'Tạo ví dụ self-invocation với exception sau khi ghi dữ liệu, rồi sửa bằng collaborator bean.',
    acceptance: 'Quan sát được dữ liệu commit/rollback trước và sau khi sửa; giải thích rõ đường đi qua proxy.'
  },
  {
    id: 'JD-07', title: 'RESTful API và idempotency', lessons: ['S2'],
    concepts: 'HTTP method/status, DTO, validation, lỗi tập trung, pagination, quyền truy cập và Idempotency-Key.',
    question: 'Khách bấm nút đặt cọc hai lần, API phải xử lý thế nào?',
    answer: 'Gắn idempotency key với một ý định giao dịch và phạm vi người dùng/API. Server lưu key, dấu vân tay request, trạng thái và kết quả xử lý. Request lặp hợp lệ nhận lại kết quả trước; cùng key nhưng khác nội dung bị từ chối. Dùng unique constraint và transaction để xử lý hai request đến đồng thời; chốt thời hạn lưu key và cách phản hồi khi yêu cầu đầu vẫn đang xử lý.',
    pitfalls: 'Chỉ disable nút ở frontend; tạo key mới mỗi lần retry; kiểm tra tồn tại rồi insert mà không có ràng buộc chống trùng.',
    lab: 'Thiết kế POST /reservations, GET /reservations/{id}, POST /reservations/{id}/cancel và POST /payment-webhooks/{provider}.',
    acceptance: 'Có request/response, mã lỗi nghiệp vụ, kiểm tra chủ sở hữu và test hai request cùng key gửi đồng thời.'
  },
  {
    id: 'JD-08', title: 'Transaction và chống giữ chỗ trùng', lessons: ['S3', 'D3'],
    concepts: 'ACID, isolation, optimistic/pessimistic locking, rollback, deadlock và cập nhật có điều kiện.',
    question: 'Chỉ thêm @Transactional đã chống được hai khách giữ cùng căn chưa?',
    answer: 'Chưa đủ; phải xem câu lệnh và mức isolation. Có thể UPDATE trạng thái từ AVAILABLE sang HELD với điều kiện WHERE id = ? AND status = AVAILABLE. Chỉ khi cập nhật đúng một dòng mới tạo reservation, trong cùng transaction. Nếu tạo reservation thất bại, cả thay đổi trạng thái phải rollback. So sánh phương án này với @Version và SELECT FOR UPDATE theo mức tranh chấp, thời gian chờ và chính sách retry.',
    code: "UPDATE apartments\nSET status = 'HELD',\n    hold_id = :hold_id,\n    hold_expires_at = :expires_at\nWHERE id = :apartment_id\n  AND status = 'AVAILABLE';\n-- Kiểm tra affected rows = 1 trước khi tạo reservation.\n-- Cả hai thao tác phải nằm trong cùng transaction.",
    pitfalls: 'SELECT rồi kiểm tra trạng thái trong Java mà thiếu bảo vệ đồng thời; job hết hạn giải phóng nhầm một lượt giữ mới.',
    lab: 'Triển khai giữ/hủy/hết hạn. Khi giải phóng, kiểm tra hold_id và trạng thái để không hủy lượt giữ của khách khác.',
    acceptance: 'Kiểm thử hai khách tranh cùng căn; rollback khi insert booking lỗi; callback và job hết hạn chạy đồng thời vẫn theo đúng quy tắc nghiệp vụ.'
  },
  {
    id: 'JD-09', title: 'SQL và tối ưu truy vấn', lessons: ['D1', 'D2'],
    concepts: 'JOIN, GROUP BY, window function, index ghép, execution plan, selectivity và keyset pagination.',
    question: 'API lịch sử đặt cọc chậm khi dữ liệu tăng, bạn bắt đầu từ đâu?',
    answer: 'Lấy SQL và tham số thực tế, đo thời gian, xem execution plan và số hàng đọc. Kiểm tra điều kiện lọc, ORDER BY, index, thống kê và lượng dữ liệu trả về. Chọn thứ tự index theo truy vấn và cân nhắc chi phí ghi. Với lịch sử sâu, đánh giá cursor theo cặp created_at/id. Seq Scan có thể hợp lý khi truy vấn lấy phần lớn bảng; cần số đo để quyết định.',
    pitfalls: 'Thêm index vào mọi cột; chỉ nhìn thời gian một lần chạy; phân trang bằng timestamp không có khóa phụ duy nhất.',
    lab: 'Tính tổng cọc theo dự án, lấy giao dịch gần nhất mỗi khách, tìm booking quá hạn và so sánh offset với cursor.',
    acceptance: 'Lưu plan và thời gian trước/sau trên cùng bộ dữ liệu; kết quả đúng khi nhiều bản ghi có cùng thời gian.'
  },
  {
    id: 'JD-10', title: 'JPA/Hibernate và N+1', lessons: ['S4'],
    concepts: 'Persistence context, dirty checking, LAZY/EAGER, DTO projection, fetch join, entity graph và batch insert.',
    question: 'Lấy 50 booking lại chạy 51 câu SQL, nguyên nhân là gì?',
    answer: 'Query đầu lấy booking; truy cập quan hệ lazy của từng booking có thể phát sinh thêm query. Chọn DTO projection, fetch join hoặc entity graph theo dữ liệu cần trả. Với phân trang collection, kiểm tra SQL thực tế và cảnh báo của Hibernate; có thể phân trang ID trước rồi lấy dữ liệu liên quan. Tránh chuyển mọi quan hệ sang EAGER vì sẽ tạo thêm tải ngoài nhu cầu.',
    pitfalls: 'Sửa N+1 bằng EAGER toàn cục; join collection rồi cho rằng limit luôn được thực hiện đúng ở database.',
    lab: 'Đo số SQL của API danh sách booking trước và sau khi sửa, kiểm tra cả trang đầu và trang sau.',
    acceptance: 'Response đúng, số query có giới hạn và không tải toàn bộ lịch sử thanh toán không cần thiết.'
  },
  {
    id: 'JD-11', title: 'Redis và cache nhất quán', lessons: ['D4'],
    concepts: 'Cache-aside, TTL, invalidation, stampede, atomic operations, Lua và hành vi khi cache lỗi.',
    question: 'Có nên dùng Redis làm nguồn duy nhất quyết định căn hộ còn trống?',
    answer: 'Trong thiết kế bài tập này, database giữ trạng thái chính thức. Redis tăng tốc lượt đọc danh mục nhưng có thể trả dữ liệu cũ; yêu cầu giữ căn vẫn phải được database xác nhận. Chốt TTL và invalidation sau cập nhật. Khi Redis lỗi, cần giới hạn tải xuống database. Lua làm nguyên tử một nhóm thao tác Redis nhưng không tạo transaction chung giữa Redis và SQL.',
    pitfalls: 'Tin trạng thái AVAILABLE từ cache để tạo booking; xóa cache trước khi DB commit; dùng Redis lock thay toàn bộ ràng buộc database.',
    lab: 'Cache chi tiết dự án, cập nhật dữ liệu và vô hiệu hóa cache; thử Redis ngừng hoạt động và nhiều cache key cùng hết hạn.',
    acceptance: 'DB vẫn chống giữ trùng; cache được cập nhật theo chính sách đã nêu; tải fallback không vượt giới hạn thử nghiệm.'
  },
  {
    id: 'JD-12', title: 'Kafka và sự kiện trùng', lessons: ['M2', 'M3'],
    concepts: 'Partition, consumer group, offset, at-least-once, producer idempotence, outbox, retry và dead letter topic.',
    question: 'Consumer đã cập nhật database rồi chết trước khi commit offset thì sao?',
    answer: 'Message có thể được đọc lại. Lưu eventId có unique constraint trong cùng transaction với thay đổi nghiệp vụ để chống tạo hiệu ứng trùng. Chỉ xác nhận xử lý sau khi transaction commit. Producer idempotence không tự bảo đảm thao tác ở database ngoài Kafka chỉ xảy ra một lần. Với outbox, ghi nghiệp vụ và event trong cùng local transaction; relay vẫn có thể gửi lặp nên consumer vẫn cần idempotency.',
    pitfalls: 'Commit offset trước khi ghi DB; cho rằng bật enable.idempotence giải quyết toàn bộ duplicate; retry vô hạn một bản tin lỗi.',
    lab: 'Phát DepositConfirmed, dừng consumer sau DB commit và cho chạy lại. Gửi cùng event nhiều lần.',
    acceptance: 'Booking chỉ được xác nhận một lần; lỗi cố định có đường chuyển DLT và quy trình xử lý lại.'
  },
  {
    id: 'JD-13', title: 'Microservices, timeout và thanh toán', lessons: ['M1', 'M4', 'M5', 'B3', 'B4'],
    concepts: 'Ranh giới dịch vụ, outbox, saga, state machine, timeout, retry, callback và reconciliation.',
    question: 'Cổng thanh toán timeout, bạn có cho khách thanh toán lại ngay không?',
    answer: 'Timeout nghĩa là chưa nhận được kết quả; đối tác có thể đã xử lý. Lưu trạng thái chờ xác minh, giữ định danh giao dịch, tra cứu đối tác hoặc chờ callback và đối soát. Retry theo hợp đồng idempotency của đối tác. Tránh giữ DB transaction dài trong lúc gọi HTTP; dùng các transaction ngắn cùng state machine và cơ chế khôi phục sau lỗi. Nếu thanh toán tới sau khi căn đã được giữ cho người khác, cần chính sách hoàn tiền hoặc xử lý thủ công rõ ràng.',
    pitfalls: 'Coi timeout là thất bại chắc chắn; hoàn tiền ngay rồi nhận callback thành công; giữ khóa DB suốt thời gian gọi mạng.',
    lab: 'Giả lập từ chối rõ ràng, thành công nhưng mất response, callback trùng và callback sau khi booking hết hạn.',
    acceptance: 'Mỗi tình huống có trạng thái, hành động tiếp theo và định danh truy vết; không tạo hai khoản thu cho cùng ý định.'
  },
  {
    id: 'JD-14', title: 'NoSQL cho dữ liệu bất động sản', lessons: ['D1', 'A4'],
    concepts: 'Document model, embedding/reference, index, consistency và lựa chọn SQL/JSONB/NoSQL. Bài bổ sung; các bài liên kết chỉ cung cấp nền tảng dữ liệu.',
    question: 'Căn hộ, biệt thự và shophouse có thuộc tính khác nhau. Bạn chọn database nào?',
    answer: 'Bắt đầu từ cách truy vấn, cập nhật, quan hệ và yêu cầu nhất quán. MongoDB phù hợp với hồ sơ listing có cấu trúc linh hoạt; PostgreSQL với JSONB cũng cần được đánh giá. Embedding hợp với dữ liệu thường đọc cùng và có kích thước giới hạn; reference hợp khi dữ liệu được chia sẻ hoặc tăng không giới hạn. Booking và thanh toán cần ràng buộc nhất quán rõ. Chỉ thêm datastore khi lợi ích đủ bù chi phí vận hành và đồng bộ.',
    pitfalls: 'Cho rằng NoSQL không có schema hoặc transaction; tách nhiều database chỉ vì muốn dùng thêm công nghệ.',
    lab: 'Thiết kế ba loại listing, các bộ lọc tìm kiếm và vòng đời cập nhật. So sánh document với bảng quan hệ + JSONB.',
    acceptance: 'Có query mẫu, index dự kiến, giới hạn kích thước document và giải thích embedding/reference.'
  },
  {
    id: 'JD-15', title: 'Testing, code review và sự cố', lessons: ['S6', 'A5', 'O4', 'O5'],
    concepts: 'Unit/integration test, Mockito, Testcontainers, WireMock, log/metrics/tracing và bất biến nghiệp vụ.',
    question: 'Unit test đều xanh nhưng production vẫn có booking trùng, bạn bổ sung gì?',
    answer: 'Mock repository không tái hiện được khóa và isolation thật. Viết integration test trên database tương ứng, chạy nhiều transaction đồng thời và kiểm tra bất biến sau khi commit. Bao phủ request/callback trùng, timeout và tiến trình dừng giữa các bước. Coverage cho biết code đã được thực thi; chất lượng assertion và kịch bản lỗi mới giúp đánh giá tính đúng. Khi review, gắn lỗi với tác động và đề xuất kiểm chứng.',
    pitfalls: 'Đồng nhất coverage cao với không có lỗi; test concurrency nhưng mọi thao tác vô tình chạy tuần tự; chỉ kiểm tra HTTP status.',
    lab: 'Kiểm thử hai khách giữ cùng căn, cùng idempotency key, callback hai lần, consumer chạy lại và callback đến muộn.',
    acceptance: 'Assertion kiểm tra cả dữ liệu cuối cùng và số hiệu ứng nghiệp vụ; log có traceId nhưng không lộ dữ liệu nhạy cảm.'
  },
  {
    id: 'JD-16', title: 'Docker, Kubernetes, Agile và kinh nghiệm dự án', lessons: ['O1', 'O2', 'O3', 'O4', 'A6'],
    concepts: 'Image/container, cấu hình môi trường, readiness/liveness, CI/CD, rollback, acceptance criteria, Scrum và STAR.',
    question: 'Bạn chịu trách nhiệm từ nhận task đến triển khai như thế nào?',
    answer: 'Làm rõ acceptance criteria, trường hợp biên và phụ thuộc; đề xuất giải pháp, viết code/test, tạo PR và xử lý review. Triển khai qua pipeline, kiểm tra sức khỏe, theo dõi lỗi và chuẩn bị rollback. Readiness quyết định khả năng nhận traffic; liveness giúp phát hiện tiến trình cần khởi động lại. Khi kể theo STAR, nêu bối cảnh, trách nhiệm cá nhân, hành động, kết quả và điều học được. Chỉ dùng số liệu hiệu năng đã thực sự đo.',
    pitfalls: 'Chỉ kể công nghệ của cả nhóm mà không nêu việc mình làm; đưa mọi phụ thuộc vào liveness; bịa TPS và tỷ lệ cải thiện.',
    lab: 'Đóng gói API và DB bằng Docker Compose. Chuẩn bị ba câu chuyện: sửa lỗi khó, tối ưu có số đo và xử lý thay đổi yêu cầu.',
    acceptance: 'Chạy được hướng dẫn khởi động; giải thích cấu hình/rollback; câu chuyện phân biệt rõ đóng góp cá nhân và kết quả nhóm.'
  }
];

window.JAVA3_STUDY_PLAN = [
  ['Ngày 1–4', 'Bài 1–4', 'Java, thuật toán và tính tiền'],
  ['Ngày 5–8', 'Bài 5–8', 'API giữ căn và chống request trùng'],
  ['Ngày 9–12', 'Bài 9–11', 'SQL, JPA và cache có đo đạc'],
  ['Ngày 13–16', 'Bài 12–14', 'Kafka, callback và thiết kế NoSQL'],
  ['Ngày 17–19', 'Bài 15–16', 'Kiểm thử lỗi, Docker và câu chuyện dự án'],
  ['Ngày 20–21', 'Phỏng vấn thử', 'Live coding, giải thích thiết kế và sửa điểm yếu']
];
