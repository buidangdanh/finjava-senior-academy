/* Java 21 / Spring Boot 3.5 — 32 giờ học thực, domain tài chính. */
window.FINANCE_BOOTCAMP = {
  title: 'Java & Spring Boot tài chính · 2 ngày',
  subtitle: '16 chuyên đề lý thuyết × 120 phút · Từ nền tảng đến tư duy senior',
  stack: 'Java 21 · Spring Boot 3.5 · PostgreSQL 17 · Maven · Redis · Kafka',
  project: 'Hiểu Java/Spring Boot qua cơ chế xử lý tiền, giao dịch, tính nhất quán và bảo mật tài chính.',
  rhythm: [['Định nghĩa 20′ + nền tảng 40′', 60], ['Cơ chế và bản chất', 30], ['So sánh và đánh đổi', 20], ['Tổng kết, tự ôn', 10]],
  prerequisites: [
    '32 giờ là thời gian học thực: mỗi ngày 8 chặng, mỗi chặng 2 giờ. Nghỉ, ăn và ngủ nằm ngoài 16 giờ học/ngày; có thể dừng giữa các chặng và tiếp tục bằng tiến độ đã lưu.',
    'Đọc theo thứ tự: định nghĩa cơ bản (20 phút) → nền tảng (40 phút) → cơ chế (30 phút) → phân biệt và đánh đổi (20 phút) → tổng kết và vấn đáp (10 phút). Mỗi chuyên đề có định nghĩa thuật ngữ hiển thị ngay đầu bài. Ngày 1 xây nền; ngày 2 nối các nền tảng thành tư duy thiết kế hệ thống tài chính.',
    'Mục tiêu 2 ngày: hiểu và giải thích được Java/Spring Boot, tính đúng của giao dịch, giới hạn của từng giải pháp và các quyết định thường gặp khi phỏng vấn. Kinh nghiệm senior còn được tích lũy qua triển khai và vận hành thực tế.',
    'Không cần cài Java, Maven, database hay Docker để học nội dung chính. Chỉ mở phần code và thực hành tham khảo khi bạn muốn kiểm chứng thêm một khái niệm.',
    'Quiz là phần tự ôn tùy chọn. Bạn tự đánh dấu đã học theo mức độ hiểu, không phải chạy code hay đạt điểm quiz để mở chặng tiếp theo.',
    'Ghi chú nên có ba phần: định nghĩa bằng lời của mình, điều kiện áp dụng và câu hỏi còn chưa rõ. Sau mỗi chuyên đề, thử giải thích lại trong 2–3 phút mà không nhìn tài liệu.'
  ],
  days: [
    { id: 1, title: 'Ngày 1 · Nền tảng Java, Spring và giao dịch dữ liệu', goal: 'Nắm kiểu dữ liệu, OOP, bộ nhớ, DI, REST, JPA và ACID; giải thích các quan hệ giữa chúng trong hệ thống tài chính.' },
    { id: 2, title: 'Ngày 2 · Độ tin cậy, bảo mật và tư duy senior', goal: 'Hiểu locking, idempotency, bảo mật, cache, messaging, giao dịch phân tán và đánh đổi kiến trúc.' }
  ],
  lessons: [
    {
      id: 'FB01', day: 1, slot: 1, title: 'Java từ gốc: kiểu dữ liệu, điều kiện, hàm và thời gian', level: 'Cơ bản', links: ['J1'],
      outcome: 'Viết chương trình tính lãi đơn và kiểm tra dữ liệu đầu vào; phân biệt ngày nghiệp vụ với thời điểm kỹ thuật.',
      story: 'Khách gửi 100 triệu với lãi suất năm 6%. Bạn cần tính lãi 30 ngày theo giả định Actual/365. Quy ước ngày và cách làm tròn phải được ghi rõ trước khi viết công thức.',
      theory: [
        ['Biến và kiểu', 'long dùng cho ID hoặc đơn vị tiền nhỏ nhất khi miền giá trị đã được giới hạn; BigDecimal dùng cho số thập phân cần chính xác. String chứa mã tài khoản, không dùng số vì có thể mất số 0 đầu. boolean biểu diễn một điều kiện, enum biểu diễn tập trạng thái có tên.'],
        ['Điều kiện và hàm', 'Một hàm nên có đầu vào, kết quả và lỗi rõ ràng. Kiểm tra số tiền dương và số ngày hợp lệ trước khi tính. return trả giá trị; throw báo không thể hoàn thành theo hợp đồng. Kiểm tra null trước khi gọi method để tránh NullPointerException.'],
        ['Thời gian nghiệp vụ', 'LocalDate là ngày không gắn múi giờ, phù hợp ngày tính lãi. Instant là một thời điểm trên dòng thời gian, phù hợp created_at. Khi chuyển đổi ngày chốt sổ, chỉ định ZoneId; không dùng mặc định máy chủ. Inject Clock trong backend để test không phụ thuộc đồng hồ thật.'],
        ['Giả định công thức', 'Ví dụ chỉ minh họa lãi đơn P × r × d / 365, không đại diện mọi sản phẩm. Day-count convention, ngày bắt đầu/kết thúc, lịch nghỉ và thời điểm làm tròn là dữ liệu nghiệp vụ phải chốt với BA.']
      ],
      examples: [{ title: 'InterestDemo.java — chạy bằng java InterestDemo.java', kind: 'Java độc lập · JDK 21', lang: 'java', code: `import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

public class InterestDemo {
    static BigDecimal interest(BigDecimal principal,
                               BigDecimal annualRate, long days) {
        if (principal.signum() <= 0 || annualRate.signum() < 0 || days < 0)
            throw new IllegalArgumentException("Invalid interest input");
        return principal.multiply(annualRate)
            .multiply(BigDecimal.valueOf(days))
            .divide(new BigDecimal("365"), 0, RoundingMode.HALF_UP);
    }
    public static void main(String[] args) {
        long days = ChronoUnit.DAYS.between(
            LocalDate.of(2026, 1, 1), LocalDate.of(2026, 1, 31));
        System.out.println(interest(new BigDecimal("100000000"),
            new BigDecimal("0.06"), days));
    }
}`, expected: '493151. Khoảng ngày lấy đầu mốc đến trước cuối mốc là 30 ngày. HALF_UP là quy tắc giả định của ví dụ.', explain: ['new BigDecimal("0.06") giữ đúng chuỗi thập phân 6%.', 'days được tính từ LocalDate, tránh nhập tay sai số ngày.', 'divide(..., 0, HALF_UP) chỉ làm tròn đến đồng ở bước cuối.'] },
      { title: 'Bẫy phần trăm và chia số nguyên', kind: 'Biểu thức Java để đối chiếu', lang: 'java', code: `System.out.println(6 / 100);       // 0: chia hai số nguyên
System.out.println(6.0 / 100);     // xấp xỉ nhị phân
System.out.println(new BigDecimal("0.06")); // thập phân chính xác`, expected: 'Không lấy 6 / 100 làm annualRate: kết quả 0 khiến toàn bộ lãi thành 0.', explain: ['Kiểu của toán hạng quyết định cách Java thực hiện phép chia.'] }],
      lab: ['Chạy ví dụ, đổi số ngày thành 0, 1 và 365 rồi dự đoán kết quả trước khi chạy.', 'Tách validateInput thành method; thử principal = -1 và rate = -0.01.', 'Thêm hàm tính phí 0,1% với phí tối thiểu 1.000 đồng theo giả định bài lab.', 'Ghi rõ trong README quy ước ngày và rounding đang sử dụng.'],
      checks: ['Giải thích được vì sao 6 / 100 bằng 0.', 'Lãi một năm theo giả định bằng 6.000.000 đồng.', 'Đầu vào âm bị từ chối; ngày 0 cho lãi 0.'],
      senior: 'Hỏi lại quy ước lãi và ngày nghiệp vụ trước khi tối ưu code. Một công thức chạy đúng cú pháp vẫn có thể sai hợp đồng sản phẩm.',
      interview: ['LocalDate và Instant khác nhau ở đâu?', 'Tại sao truyền Clock vào service giúp test ổn định?'],
      quiz: [
        { q: 'Biểu thức Java 6 / 100 trả về gì?', options: ['0', '0.06', '6', 'Ném exception'], answer: 0, why: 'Cả hai toán hạng là int nên kết quả chia bị cắt phần lẻ.' },
        { q: 'Kiểu nào phù hợp nhất cho thời điểm nhận callback?', options: ['LocalDate', 'Instant', 'int', 'Ngày dạng dd/MM/yyyy không múi giờ'], answer: 1, why: 'Instant xác định thời điểm; định dạng hiển thị được thực hiện sau với múi giờ cụ thể.' }
      ], sources: [['Java 21 API', 'https://docs.oracle.com/en/java/javase/21/docs/api/']]
    },
    {
      id: 'FB02', day: 1, slot: 2, title: 'OOP và Money: bất biến, BigDecimal và quy tắc miền', level: 'Cơ bản → Middle', links: ['J1', 'J6'],
      outcome: 'Đóng gói tiền kèm loại tiền; từ chối cộng khác currency, kiểm soát scale và bảo toàn tổng khi chia tiền.',
      story: 'Một service cộng 10 USD với 10 VND vì cả hai đều là BigDecimal. Kiểu dữ liệu có độ chính xác tốt nhưng thiếu ngữ nghĩa vẫn cho phép sai nghiệp vụ.',
      theory: [
        ['Encapsulation', 'Đặt quy tắc trong constructor hoặc method của đối tượng miền. Money phải có amount và currency. DTO nhận từ HTTP là dữ liệu chưa được tin cậy; đối tượng miền chỉ được tạo khi bất biến đã thỏa mãn.'],
        ['Bất biến và record', 'Record giữ các component final nhưng chỉ bất biến nông. Với BigDecimal và Currency vốn bất biến, Money dễ bảo vệ hơn một object có setter. Nếu record chứa List, cần defensive copy; record không tự khóa phần tử bên trong.'],
        ['Giá trị và biểu diễn', 'BigDecimal có value và scale: 100.0 và 100.00 compareTo bằng 0 nhưng equals khác nhau. Nếu dùng làm key, chuẩn hóa biểu diễn tại biên. setScale với UNNECESSARY từ chối làm tròn âm thầm; rounding phải là thao tác nghiệp vụ có chủ đích.'],
        ['Phân bổ tiền', 'Chia 100.000 đồng cho ba đợt: 33.334 + 33.333 + 33.333. Lấy thương nguyên và phân bổ phần dư theo thứ tự được quy định. Không chia và làm tròn độc lập rồi hy vọng tổng khớp.']
      ],
      examples: [{ title: 'MoneyDemo.java — record và kiểm tra loại tiền', kind: 'Java độc lập · JDK 21', lang: 'java', code: `import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Currency;
import java.util.Objects;

public class MoneyDemo {
    record Money(BigDecimal amount, Currency currency) {
        Money {
            Objects.requireNonNull(amount);
            Objects.requireNonNull(currency);
            int scale = currency.getDefaultFractionDigits();
            if (scale < 0) throw new IllegalArgumentException("Unsupported currency");
            amount = amount.setScale(scale, RoundingMode.UNNECESSARY);
        }
        Money add(Money other) {
            if (!currency.equals(other.currency))
                throw new IllegalArgumentException("Currency mismatch");
            return new Money(amount.add(other.amount), currency);
        }
    }
    public static void main(String[] args) {
        Currency vnd = Currency.getInstance("VND");
        Money result = new Money(new BigDecimal("100000"), vnd)
            .add(new Money(new BigDecimal("2000"), vnd));
        System.out.println(result.amount().toPlainString());
    }
}`, expected: '102000. Thêm 0.1 VND sẽ bị từ chối vì lab giả định VND chỉ hạch toán đơn vị đồng.', explain: ['Constructor chuẩn hóa scale nên equality của Money có ý nghĩa nhất quán hơn.', 'Money có thể biểu diễn số âm cho một số phép tính; quy tắc số tiền chuyển phải dương thuộc TransferCommand.', 'Không áp dụng quy tắc scale mặc định này cho mọi bước tính lãi trung gian.'] },
      { title: 'Sai và đúng khi so tiền', kind: 'Biểu thức Java', lang: 'java', code: `var a = new BigDecimal("100.0");
var b = new BigDecimal("100.00");
System.out.println(a.equals(b));       // false
System.out.println(a.compareTo(b));   // 0
// add không sửa a:
a.add(BigDecimal.ONE);
System.out.println(a);                // 100.0`, expected: 'false, 0, 100.0. Cần gán kết quả nếu muốn giữ giá trị sau phép cộng.', explain: ['Equals/hashCode phải đồng thuận nếu Money đi vào HashMap hoặc HashSet.'] }],
      lab: ['Chạy MoneyDemo và thử cộng khác currency.', 'Viết allocateVnd(total, parts) cho total không âm và parts > 0; dùng divideAndRemainder hoặc đơn vị nguyên.', 'Thử 100000/3, 2/3 và 0/3; quy định thứ tự nhận đồng dư.', 'Tạo TransferCommand từ chối amount <= 0 và fromId == toId.'],
      checks: ['Tổng các phần phân bổ bằng tổng gốc.', 'Không cộng được hai loại tiền khác nhau.', 'Giải thích được giới hạn record và quy tắc làm tròn trung gian.'],
      senior: 'Thiết kế bất biến theo từng sản phẩm. Không mặc định HALF_EVEN, HALF_UP hay scale = 2 là chuẩn chung cho toàn bộ nghiệp vụ tài chính.',
      interview: ['Record có tự làm List bên trong immutable không?', 'Tại sao Money cần chứa currency?'],
      quiz: [
        { q: '100.0 và 100.00 có compareTo trả về gì?', options: ['-1', '1', '0', 'Không biên dịch'], answer: 2, why: 'compareTo so sánh giá trị số học; equals còn xét scale.' },
        { q: 'Record chứa List có mặc nhiên bất biến sâu?', options: ['Có', 'Không, cần bảo vệ dữ liệu bên trong', 'Chỉ khi có getter', 'Chỉ khi chạy đa luồng'], answer: 1, why: 'final giữ tham chiếu không đổi, không ngăn sửa object được tham chiếu.' }
      ], sources: [['BigDecimal Java 21', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigDecimal.html']]
    },
    {
      id: 'FB03', day: 1, slot: 3, title: 'Collections, Streams và đối soát giao dịch', level: 'Cơ bản → Middle', links: ['J5', 'B4'],
      outcome: 'Dùng Map/Set để phát hiện trùng và lệch dữ liệu; giải thích thời gian và bộ nhớ của thuật toán.',
      story: 'File đối tác có P1 = 100, P2 = 250, còn nội bộ có P1 = 100, P2 = 200. Bạn cần phân biệt lệch tiền, thiếu giao dịch và bản ghi lặp trước khi nghĩ đến hoàn tiền.',
      theory: [
        ['List, Set, Map', 'List giữ thứ tự và cho phép trùng; Set trả lời một ID đã xuất hiện chưa; Map ánh xạ ID sang giao dịch. HashMap/HashSet có thời gian tra cứu kỳ vọng O(1), không phải cam kết mọi lần tra cứu đều hằng số.'],
        ['Một lượt duyệt', 'Nạp dữ liệu nội bộ vào Map theo reference rồi duyệt file đối tác để đối chiếu. Thời gian kỳ vọng O(n + m), bộ nhớ O(n). Nếu hai nguồn quá lớn để vừa RAM, cân nhắc sort-merge, phân bucket hoặc đối chiếu tại database.'],
        ['Streams có kiểm soát', 'filter/map/reduce hợp với phép biến đổi thuần. Không ẩn thao tác ghi DB hoặc gọi HTTP trong stream song song. Khi collect toMap gặp key trùng, phải xác định đó là dữ liệu lỗi hay có quy tắc hợp nhất; không tự chọn bản ghi cuối để che lỗi.'],
        ['Đối soát chưa phải hạch toán', 'Phát hiện mismatch chỉ tạo báo cáo điều tra. Số tiền, currency, trạng thái, ngày chốt và định danh đối tác đều cần kiểm tra trước khi quyết định bù trừ. HashSet trong RAM không thay thế ràng buộc chống hạch toán lặp bền vững.']
      ],
      examples: [{ title: 'ReconcileDemo.java — đối chiếu hai nguồn', kind: 'Java độc lập · JDK 21', lang: 'java', code: `import java.math.BigDecimal;
import java.util.*;

public class ReconcileDemo {
    public static void main(String[] args) {
        Map<String, BigDecimal> core = Map.of(
            "P1", new BigDecimal("100"), "P2", new BigDecimal("200"));
        Map<String, BigDecimal> partner = Map.of(
            "P1", new BigDecimal("100.0"), "P2", new BigDecimal("250"));
        Set<String> refs = new TreeSet<>(core.keySet());
        refs.addAll(partner.keySet());
        for (String ref : refs) {
            String status;
            if (!core.containsKey(ref)) status = "MISSING_CORE";
            else if (!partner.containsKey(ref)) status = "MISSING_PARTNER";
            else status = core.get(ref).compareTo(partner.get(ref)) == 0
                ? "MATCH" : "AMOUNT_MISMATCH";
            System.out.println(ref + ": " + status);
        }
    }
}`, expected: 'P1: MATCH; P2: AMOUNT_MISMATCH. TreeSet giúp output có thứ tự, đồng thời thêm chi phí O(k log k) cho phần hợp nhất/sắp xếp key trong ví dụ.', explain: ['compareTo bỏ khác biệt biểu diễn 100 và 100.0.', 'Map ở ví dụ dùng dữ liệu cùng currency theo giả định; lab cần bổ sung currency.', 'Thuật toán tối ưu không cần thứ tự có thể dùng HashSet để giữ kỳ vọng O(n + m).'] },
      { title: 'Bắt ID trùng trước khi collect', kind: 'Trích đoạn Java · biến refs là List<String>', lang: 'java', code: `Set<String> seen = new HashSet<>();
Set<String> duplicate = new HashSet<>();
for (String ref : refs) {
    if (!seen.add(ref)) duplicate.add(ref);
}
// Không tự xóa duplicate rồi hạch toán; xuất báo cáo để kiểm tra.`, expected: 'Với P1, P2, P1, duplicate chứa P1.', explain: ['Set.add trả false khi phần tử bằng nhau đã tồn tại.'] }],
      lab: ['Thêm P3 chỉ có nội bộ và P4 chỉ có đối tác.', 'Đổi mô hình từ Map<String, BigDecimal> sang record Tx(ref, amount, currency, status).', 'Đếm số lượng và tổng tiền theo từng nhóm lỗi.', 'Giải thích cách xử lý file 10 triệu dòng khi RAM chỉ 512 MB.'],
      checks: ['Phát hiện được trùng, thiếu hai phía và lệch tiền.', 'Không cộng tiền khác currency vào cùng tổng.', 'Nêu được đánh đổi giữa HashMap, TreeMap và sort-merge.'],
      senior: 'Không gắn nhãn MATCH chỉ vì số tiền bằng nhau. Khóa đối chiếu phải đúng phạm vi đối tác, currency và ngày nghiệp vụ.',
      interview: ['Khi nào Map tốt hơn hai vòng for lồng nhau?', 'Tại sao không dùng parallelStream để gửi từng lệnh hoàn tiền?'],
      quiz: [
        { q: 'HashSet.add(id) trả false nghĩa là gì?', options: ['Set đầy', 'Phần tử tương đương đã tồn tại', 'ID chưa tồn tại', 'Hash luôn bị lỗi'], answer: 1, why: 'Set không thêm phần tử trùng theo hợp đồng equals/hashCode.' },
        { q: 'Hai nguồn không vừa RAM, nên làm gì?', options: ['Tăng heap vô hạn', 'sort-merge hoặc phân bucket/stream theo giới hạn RAM', 'Dùng parallelStream là đủ', 'Bỏ kiểm tra trùng'], answer: 1, why: 'Thiết kế xử lý theo từng phần giúp giới hạn bộ nhớ; parallelism không tự giảm dữ liệu cần giữ.' }
      ], sources: [['Collections Java 21', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html']]
    },
    {
      id: 'FB04', day: 1, slot: 4, title: 'JVM, exception và concurrency: hiểu trước khi tăng luồng', level: 'Middle', links: ['J2', 'J3', 'J4'],
      outcome: 'Phân biệt visibility/atomicity, tài nguyên CPU/I/O và khóa JVM/DB; đọc tín hiệu bộ nhớ cơ bản.',
      story: 'Hai luồng đều đọc số dư 100, mỗi luồng trừ 80 rồi ghi lại 20. Hệ thống đã chi 160 nhưng ghi nhận chỉ giảm 80. Vấn đề là chuỗi đọc-kiểm tra-ghi, không phải thiếu thread.',
      theory: [
        ['JVM memory', 'Heap chứa phần lớn object, stack giữ frame của từng thread, ngoài heap còn metaspace/direct/native memory. Xmx không phải tổng RAM của process. OOM có thể do giữ tham chiếu lâu, queue không giới hạn hoặc cấp phát quá nhiều; thu thập dữ liệu rồi mới chọn cách sửa.'],
        ['Visibility và atomicity', 'volatile giúp công bố giá trị và thứ tự theo Java Memory Model, nhưng counter++ vẫn gồm nhiều bước. AtomicInteger bảo vệ phép cập nhật đơn; synchronized hoặc lock bảo vệ vùng thao tác cùng monitor. Mọi bên truy cập phải tuân thủ cùng giao thức khóa.'],
        ['Giới hạn phạm vi', 'Khóa trong một JVM không điều phối nhiều pod. Tài khoản tài chính phải được bảo vệ bằng transaction/constraint/locking ở nơi giữ dữ liệu chính thức. AtomicInteger trong ví dụ chỉ minh họa CAS với số nguyên trong RAM.'],
        ['Thread và lỗi', 'Virtual threads của Java 21 phù hợp tác vụ chờ I/O, không tạo thêm CPU hoặc DB connection. Giới hạn đồng thời với semaphore/pool tài nguyên. Khi dùng Future, phải lấy kết quả và quan sát exception; bỏ qua Future có thể che lỗi tác vụ.']
      ],
      examples: [{ title: 'ConcurrencyDemo.java — đủ tiền bằng cập nhật nguyên tử', kind: 'Java độc lập · mô hình RAM một JVM', lang: 'java', code: `import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

public class ConcurrencyDemo {
    static final AtomicInteger balance = new AtomicInteger(100);
    static boolean debit(int amount) {
        if (amount <= 0) throw new IllegalArgumentException();
        while (true) {
            int before = balance.get();
            if (before < amount) return false;
            if (balance.compareAndSet(before, before - amount)) return true;
        }
    }
    public static void main(String[] args) throws Exception {
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            Future<Boolean> a = executor.submit(() -> debit(80));
            Future<Boolean> b = executor.submit(() -> debit(80));
            int successes = (a.get() ? 1 : 0) + (b.get() ? 1 : 0);
            System.out.println(successes + ":" + balance.get());
        }
    }
}`, expected: '1:20, không phụ thuộc luồng nào thắng. Đây không phải triển khai tài khoản bền vững và không ghi sổ cái.', explain: ['CAS thất bại thì đọc lại giá trị mới, không tiếp tục dùng before đã cũ.', 'Future.get truyền lỗi tác vụ về bên gọi.', 'Cơ chế DB ở ngày 2 thay cho bộ đếm RAM khi chạy nhiều instance.'] },
      { title: 'Sai: volatile không làm ++ nguyên tử', kind: 'Trích đoạn minh họa race condition', lang: 'java', code: `// field trong một class:
volatile int counter = 0;
// hai thread có thể cùng đọc 0 rồi cùng ghi 1:
counter++; // read -> add -> write`, expected: 'Kết quả có thể nhỏ hơn số lần tăng. Không viết test kỳ vọng race luôn xảy ra ở mọi lần chạy.', explain: ['Lỗi đồng thời phải được giải thích bằng interleaving, không chỉ bằng một lần chạy may rủi.'] }],
      lab: ['Chạy ví dụ 100 lần và kiểm tra mỗi lần đúng một lần debit thành công.', 'Đổi sang 50 tác vụ rút 3 từ 100; kỳ vọng 33 thành công, còn 1.', 'Viết timeline lost update của hai request.', 'Ghi lại ba giới hạn: số tác vụ đang chờ, số connection DB và timeout gọi đối tác.'],
      checks: ['Không dùng volatile để thay phép cộng nguyên tử.', 'Phân biệt khóa JVM với khóa DB.', 'Giải thích được vì sao virtual threads không giúp DB chịu tải vô hạn.'],
      senior: 'Đánh đổi throughput, latency và bounded resource bằng số đo. Không lấy việc tăng thread hoặc đổi GC làm lời giải mặc định.',
      interview: ['volatile khác synchronized như thế nào?', 'CPU-bound và I/O-bound ảnh hưởng cách chọn executor ra sao?'],
      quiz: [
        { q: 'Điều nào đúng về volatile int x và x++?', options: ['++ luôn atomic', 'Visibility không đồng nghĩa toàn bộ ++ atomic', 'Không thread nào nhìn thấy x', 'Tự khóa DB'], answer: 1, why: '++ là chuỗi đọc-sửa-ghi; volatile không gộp chuỗi đó thành một thao tác nguyên tử.' },
        { q: 'Bật virtual threads có xóa giới hạn connection pool không?', options: ['Có', 'Không', 'Chỉ với PostgreSQL', 'Chỉ khi nhiều CPU'], answer: 1, why: 'Thread là cơ chế thực thi; connection và năng lực DB vẫn là tài nguyên hữu hạn.' }
      ], sources: [['AtomicInteger', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html']]
    }
  ]
};

window.FINANCE_BOOTCAMP.lessons.push(
  {
    id: 'FB05', day: 1, slot: 5, title: 'Spring Boot, IoC và API đầu tiên', level: 'Cơ bản → Middle', links: ['S1', 'S2'],
    outcome: 'Tạo ứng dụng, hiểu dependency injection và đường đi HTTP → Controller → Service; dựng API báo phí.',
    story: 'Frontend cần biết phí trước khi xác nhận chuyển tiền. API báo phí là phép tính không thay đổi số dư, phù hợp để bắt đầu trước khi mở transaction.',
    theory: [
      ['Boot và Framework', 'Spring Framework cung cấp container IoC, DI, MVC và transaction abstraction. Spring Boot thêm auto-configuration, starter và cơ chế khởi chạy để giảm cấu hình lặp. Auto-configuration dựa trên classpath, property và bean hiện có; không phải một phép tự động hiểu nghiệp vụ.'],
      ['DI và bean', 'Controller cần FeeService thì khai báo qua constructor. Container tạo object và đưa dependency vào. Constructor injection giúp dependency rõ ràng, dễ tạo object trong unit test. Singleton là scope mặc định theo container; tránh lưu amount/customer hiện tại vào field mutable của singleton.'],
      ['HTTP đi qua các tầng', 'JSON được chuyển thành request DTO, validation chạy, Controller gọi service và ánh xạ kết quả ra response. Domain giữ quy tắc; Repository lo persistence. @SpringBootApplication đặt ở package gốc để component scan thấy package con.'],
      ['Cấu hình theo môi trường', 'Port, DB URL và timeout nằm trong configuration; secret đi qua môi trường hoặc secret manager. Dùng cấu hình có kiểu và validation khi số property tăng. Không đặt mật khẩu thật trong ví dụ hoặc commit vào Git.']
    ],
    examples: [{title: 'FeeService.java — công thức báo phí', kind: 'File Spring · cần starter-web, validation', lang: 'java', code: `package academy.transfer;
import java.math.BigDecimal;
import java.math.RoundingMode;
import org.springframework.stereotype.Service;

@Service
public class FeeService {
    public BigDecimal quote(BigDecimal amount) {
        if (amount == null || amount.signum() <= 0)
            throw new IllegalArgumentException("Amount must be positive");
        return amount.multiply(new BigDecimal("0.001"))
            .max(new BigDecimal("1000"))
            .setScale(0, RoundingMode.HALF_UP);
    }
}`, expected: '1.000.000 VND → phí 1.000; 5.000.000 → phí 5.000. Đây là biểu phí giả định phục vụ lab.', explain: ['Bean stateless chỉ giữ quy tắc, không giữ số tiền của request trước.', 'Service vẫn kiểm tra bất biến dù Controller đã validation.']},
    {title: 'FeeController.java — tạo thêm TransferApplication với @SpringBootApplication', kind: 'File Spring · package academy.transfer', lang: 'java', code: `package academy.transfer;
import java.math.BigDecimal;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/fees")
public class FeeController {
    private final FeeService fees;
    public FeeController(FeeService fees) { this.fees = fees; }
    public record Request(@NotNull @DecimalMin("1")
                          @Digits(integer=15, fraction=0) BigDecimal amount) {}
    public record Response(String currency, String fee) {}
    @PostMapping("/quote")
    public Response quote(@Valid @RequestBody Request request) {
        return new Response("VND", fees.quote(request.amount()).toPlainString());
    }
}`, expected: 'POST /api/fees/quote với {"amount":"5000000"} trả {"currency":"VND","fee":"5000"}. Chưa thêm security ở chặng này; chỉ chạy lab cục bộ.', explain: ['Chạy mvn spring-boot:run sau khi tạo main application. Nếu có Security starter, cần cấu hình bảo mật theo FB10.', 'DTO response trả tiền dạng chuỗi để client không mất độ chính xác.']}],
    lab: ['Tạo project đúng stack, main class và hai file trên trong cùng package.', 'Chạy API bằng HTTP client với amount 1.000.000 và 5.000.000.', 'Viết unit test FeeService bằng new FeeService(), không load Spring context.', 'Thêm một cấu hình phí tối thiểu và giải thích môi trường dev/test khác nhau thế nào.'],
    checks: ['Giải thích được constructor injection và component scan.', 'API báo phí không ghi DB hoặc sửa số dư.', 'Chạy được unit test service không cần server.'],
    senior: 'Đừng dùng field mutable của singleton để chứa dữ liệu từng request. Test đơn vị và integration test có mục tiêu khác nhau.',
    interview: ['Spring Boot khác Spring Framework ở đâu?', 'Vì sao constructor injection giúp test dễ hơn?'],
    quiz: [
      {q:'Bean singleton có nghĩa là gì?',options:['Một object trên toàn bộ mọi pod','Một bean instance theo container và định nghĩa bean thông thường','Một instance mỗi request','Tự động thread-safe'],answer:1,why:'Singleton scope không chia sẻ object giữa các JVM và không tự bảo đảm thread safety.'},
      {q:'API chỉ báo phí có nên tự trừ số dư?',options:['Có để kiểm tra','Không, báo phí và thực thi là hai hành vi riêng','Có nếu dùng GET','Tùy số thread'],answer:1,why:'Tách tác vụ tính toán khỏi tác vụ có hiệu ứng tiền tệ giúp hợp đồng API rõ và dễ kiểm thử.'}
    ], sources: [['Spring Boot 3.5 requirements','https://docs.spring.io/spring-boot/3.5/system-requirements.html']]
  },
  {
    id:'FB06', day:1, slot:6, title:'REST chuẩn: validation, lỗi nghiệp vụ và hợp đồng API', level:'Middle', links:['S2','K5'],
    outcome:'Thiết kế API chuyển tiền có đầu vào, lỗi và ownership rõ; phân biệt lỗi dữ liệu, quyền và xung đột.',
    story:'Khách nhập số tiền âm nhưng API trả 200 kèm chuỗi lỗi. Frontend hiểu là giao dịch thành công. Cả HTTP status và nội dung lỗi cần có hợp đồng nhất quán.',
    theory:[
      ['Ba tầng kiểm tra','Validation cú pháp kiểm tra trường bắt buộc, số dương và định dạng. Domain kiểm tra quy tắc như không chuyển vào chính mình. Authorization kiểm tra chủ sở hữu tài khoản. Không coi một annotation @Positive là đã đủ điều kiện chuyển tiền.'],
      ['HTTP và trạng thái giao dịch','400 cho request không hợp lệ; 401 cho thiếu hoặc sai xác thực; 403 khi không đủ quyền; 409 cho xung đột trạng thái theo hợp đồng. 201 dùng khi đã tạo tài nguyên, 202 khi đã tiếp nhận xử lý bất đồng bộ. HTTP 202 không đồng nghĩa tiền đã đến bên nhận.'],
      ['ProblemDetail','Chuẩn hóa lỗi bằng status, type, title, detail và mã lỗi ổn định. Client dựa vào errorCode để quyết định hành vi, không parse câu tiếng Việt. Không trả SQL, stacktrace hoặc token. traceId hỗ trợ tìm lỗi trong hệ thống quan sát.'],
      ['Idempotency ở biên API','POST chuyển tiền cần một key gắn với ý định. Request lặp, request đang xử lý và key bị tái dùng với payload khác phải có phản hồi được mô tả. FB09 sẽ thực hiện bảo vệ bền vững ở database.']
    ],
    examples:[{title:'TransferRequest.java — dữ liệu cú pháp hợp lệ chưa chắc có quyền chuyển',kind:'File DTO · Spring Validation',lang:'java',code:`import java.math.BigDecimal;
import jakarta.validation.constraints.*;

public record TransferRequest(
    @NotNull @Positive Long fromId,
    @NotNull @Positive Long toId,
    @NotNull @DecimalMin("1")
    @Digits(integer=15, fraction=0) BigDecimal amount,
    @NotBlank @Pattern(regexp="VND") String currency
) {}`,expected:'Thiếu amount hoặc amount = -1 phải bị từ chối. fromId = toId cần thêm domain check; owner cần kiểm tra từ principal.',explain:['Giới hạn currency VND để lab có phạm vi rõ; không ngầm hỗ trợ đa tiền tệ.', 'Dùng @Valid tại tham số Controller để kích hoạt validation.']},
    {title:'ApiErrors.java — phản hồi lỗi validation có cấu trúc',kind:'File Spring · ControllerAdvice',lang:'java',code:`import org.springframework.http.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

@RestControllerAdvice
public class ApiErrors {
    @ExceptionHandler(MethodArgumentNotValidException.class)
    ResponseEntity<ProblemDetail> invalid(MethodArgumentNotValidException ex) {
        ProblemDetail body = ProblemDetail.forStatusAndDetail(
            HttpStatus.BAD_REQUEST, "Request validation failed");
        body.setTitle("Invalid request");
        body.setProperty("errorCode", "INVALID_REQUEST");
        return ResponseEntity.badRequest().body(body);
    }
}`,expected:'HTTP 400, body có errorCode = INVALID_REQUEST; không có SQL hoặc stacktrace.',explain:['Thêm handler domain riêng cho INSUFFICIENT_FUNDS hoặc ACCOUNT_BLOCKED; không gom mọi exception thành lỗi 400.', 'Lỗi ngoài dự kiến cần log nội bộ có traceId và phản hồi 500 đã lọc thông tin.']}],
    lab:['Viết hợp đồng POST /api/transfers và GET /api/transfers/{id}.','Lập bảng response cho thiếu amount, khác currency, không đủ số dư, key trùng và thành công.','Gửi JSON sai định dạng và kiểm tra không lộ exception thô.','Mô tả cách API trả trạng thái PENDING khi xử lý bất đồng bộ.'],
    checks:['HTTP status và errorCode không mâu thuẫn.','Phân biệt validation với authorization.','GET tra cứu không tạo giao dịch mới.'],
    senior:'Mã lỗi là hợp đồng có version và được kiểm thử. Đừng thay toàn bộ exception thành thông báo thành công để frontend dễ xử lý.',
    interview:['PUT idempotent có nghĩa mọi response phải giống hệt nhau không?','Bạn xử lý request cùng key nhưng khác amount ra sao?'],
    quiz:[
      {q:'@Valid chứng minh được điều nào?',options:['Tài khoản thuộc người gọi','Các constraint khai báo đã được kiểm tra','Đủ số dư','Đối tác đã nhận tiền'],answer:1,why:'Ownership, số dư và kết quả đối tác thuộc các kiểm tra khác.'},
      {q:'HTTP 202 của yêu cầu chuyển tiền nói gì?',options:['Tiền chắc chắn đã tới','Yêu cầu đã được tiếp nhận xử lý','Luôn thất bại','Không cần API tra cứu'],answer:1,why:'Client cần định danh và cơ chế tra trạng thái cuối cùng.'}
    ],sources:[['Spring MVC validation','https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html']]
  },
  {
    id:'FB07',day:1,slot:7,title:'SQL, JPA và mô hình lưu trữ tài khoản',level:'Middle',links:['D1','D2','S4'],
    outcome:'Tạo schema lab, phân biệt entity/DTO, hiểu dirty checking và phát hiện N+1.',
    story:'API danh sách 50 tài khoản phát sinh 51 query khi đọc tên khách. Đồng thời migration không có CHECK nên một job có thể ghi số dư âm dù Controller đã validation.',
    theory:[
      ['Schema bảo vệ dữ liệu','PK định danh, FK giữ quan hệ, UNIQUE chặn trùng trong phạm vi xác định, CHECK chặn giá trị sai trên từng dòng. NUMERIC(19,0) là lựa chọn lab VND; phải thiết kế lại nếu hỗ trợ fractional units hoặc đa currency. Constraint số dư không âm chỉ hợp sản phẩm không thấu chi.'],
      ['Entity và persistence context','Entity được quản lý trong persistence context; Hibernate phát hiện thay đổi và flush SQL. save không nhất thiết đồng nghĩa đã commit. Không serialize entity trực tiếp ra API: quan hệ lazy, trường nhạy cảm và vòng lặp có thể gây lỗi. Dùng DTO.'],
      ['N+1 và projection','Danh sách account rồi truy cập từng customer có thể sinh query bổ sung. Chọn DTO projection/fetch strategy theo response. Fetch join collection với pagination cần kiểm tra SQL; có thể tách lấy ID trang rồi lấy dữ liệu liên quan.'],
      ['Index theo truy vấn','Truy vấn theo owner_id và ORDER BY id có thể dùng index (owner_id, id). Mỗi index tốn chi phí ghi và lưu trữ. Đọc EXPLAIN trên dữ liệu đại diện; Seq Scan có thể phù hợp với bảng nhỏ hoặc truy vấn lấy phần lớn dữ liệu.']
    ],
    examples:[{title:'V1__account.sql — chạy trên DB lab riêng',kind:'SQL PostgreSQL 17 · nền cho FB08',lang:'sql',code:`CREATE TABLE account (
    id BIGINT PRIMARY KEY,
    owner_subject VARCHAR(120) NOT NULL,
    currency CHAR(3) NOT NULL CHECK (currency = 'VND'),
    balance NUMERIC(19,0) NOT NULL CHECK (balance >= 0)
);

CREATE INDEX idx_account_owner ON account(owner_subject, id);
INSERT INTO account VALUES
 (1, 'alice', 'VND', 1000000),
 (2, 'bob',   'VND', 200000);
SELECT id, balance FROM account
 WHERE owner_subject = 'alice' ORDER BY id;`,expected:'Alice có account 1, số dư 1.000.000. UPDATE balance = -1 bị CHECK từ chối.',explain:['Đây là số dư vận hành của lab, chưa phải toàn bộ mô hình GL ngân hàng.', 'Flyway quản lý schema; dùng ddl-auto=validate sau khi mapping entity.']},
    {title:'Account.java — mapping tối thiểu, imports rút gọn',kind:'File JPA · cần constructor không tham số',lang:'java',code:`import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name="account")
public class Account {
    @Id private Long id;
    @Column(name="owner_subject", nullable=false)
    private String ownerSubject;
    private String currency;
    @Column(precision=19, scale=0, nullable=false)
    private BigDecimal balance;
    protected Account() {}
    public Long getId() { return id; }
    public BigDecimal getBalance() { return balance; }
}`,expected:'Ứng dụng validate được mapping. Đặt spring.jpa.open-in-view=false để dữ liệu response được chuẩn bị trong service.',explain:['Không thêm public setter cho mọi field nếu domain có bất biến.', 'Không thêm @Version khi schema chưa có version; FB09 sẽ giải thích optimistic locking riêng.']}],
    lab:['Tạo database mini_transfer bằng Docker/PostgreSQL; trỏ datasource qua biến môi trường.','Chạy migration và test CHECK balance >= 0.','Viết query lịch sử account và DTO response chỉ có trường cần dùng.','Bật SQL log trong dev, đo số query trước/sau khi đổi projection.'],
    checks:['Schema và entity tương thích.','Không trả owner/token/quan hệ nội bộ ngoài ý muốn.','Phân biệt flush và commit.'],
    senior:'Constraint DB và domain check bổ sung nhau. Domain tạo thông báo rõ; DB bảo vệ dữ liệu trước nhiều code path hoặc nhiều instance.',
    interview:['Khi nào save chưa ghi SQL ngay?','Vì sao chuyển mọi quan hệ sang EAGER không phải cách sửa N+1 chung?'],
    quiz:[
      {q:'JPA flush đồng nghĩa transaction đã commit?',options:['Có','Không','Chỉ khi có save','Chỉ khi PostgreSQL'],answer:1,why:'Flush đồng bộ thay đổi xuống DB trong transaction; commit mới kết thúc transaction thành công.'},
      {q:'Index nên được chọn theo gì?',options:['Mọi cột đều cần index','Truy vấn, độ chọn lọc và chi phí ghi','Tên cột dài nhất','Số controller'],answer:1,why:'Index phục vụ access pattern và có chi phí, cần xác minh bằng execution plan.'}
    ],sources:[['PostgreSQL constraints','https://www.postgresql.org/docs/17/ddl-constraints.html']]
  },
  {
    id:'FB08',day:1,slot:8,title:'Transaction chuyển tiền và sổ kép: commit cùng nhau',level:'Middle → Senior',links:['S3','B1','D3'],
    outcome:'Thực hiện một chuyển tiền nội bộ nguyên tử; tạo journal/postings và biết rollback khi một bước lỗi.',
    story:'A chuyển 150.000 cho B. Nếu trừ A rồi server chết trước khi cộng B, chỉ các thao tác ở cùng transaction DB mới có thể bảo vệ việc cả hai cùng thành công hoặc cùng thất bại.',
    theory:[
      ['Ranh giới local ACID','Chuyển nội bộ một DB có thể dùng local transaction: khóa tài khoản, kiểm tra, cập nhật hai số dư, tạo journal và hai postings. Không gọi HTTP đối tác trong vùng giữ khóa. Nếu nhiều datastore tham gia, local transaction không bao phủ hết.'],
      ['Bút toán minh họa','Với tài khoản tiền gửi là khoản nợ của ngân hàng: ghi Nợ tài khoản A làm giảm tiền gửi A, ghi Có tài khoản B làm tăng tiền gửi B. Journal phải có tổng Nợ = Có theo currency. Lab chỉ có hai tài khoản khách và không phí, chưa bao phủ tất cả GL/settlement.'],
      ['Rollback và proxy','Method service được bean khác gọi qua proxy mới nhận advice theo cấu hình proxy thông thường. RuntimeException mặc định dẫn đến rollback; checked exception cần cấu hình theo hợp đồng. Bắt exception và return success có thể khiến transaction commit dữ liệu dở.'],
      ['Bất biến nhiều dòng','CHECK trên một posting không tự kiểm tra tổng các dòng của journal. Dịch vụ ghi sổ phải tạo postings cân bằng trong cùng transaction; ràng buộc mạnh hơn cần mô hình DB/trigger đã được thiết kế, cùng kiểm tra đối soát định kỳ.']
    ],
    examples:[{title:'V2__journal.sql — thêm sau schema FB07',kind:'SQL PostgreSQL 17',lang:'sql',code:`CREATE TABLE journal (
    id UUID PRIMARY KEY, currency CHAR(3) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE posting (
    journal_id UUID NOT NULL REFERENCES journal(id),
    account_id BIGINT NOT NULL REFERENCES account(id),
    side CHAR(1) NOT NULL CHECK (side IN ('D','C')),
    amount NUMERIC(19,0) NOT NULL CHECK (amount > 0),
    PRIMARY KEY (journal_id, account_id, side)
);`,expected:'Hai postings hợp lệ cho mỗi journal chuyển nội bộ: D tài khoản nguồn và C tài khoản đích, cùng amount.',explain:['Schema chưa có idempotency: FB09 bổ sung để request retry không tạo journal mới.', 'Currency của các account phải được kiểm tra phù hợp trước khi ghi.']},
    {title:'Một lần chuyển A → B trong DB lab',kind:'SQL chạy nguyên khối · dữ liệu mẫu FB07',lang:'sql',code:`BEGIN;
SELECT id, balance FROM account WHERE id IN (1,2)
 ORDER BY id FOR UPDATE;
-- Dữ liệu lab: A=1.000.000; đủ chuyển 150.000, cả hai là VND.
-- Service thực tế phải kiểm tra đủ 2 account, quyền và số dư.
UPDATE account SET balance = balance - 150000 WHERE id=1;
UPDATE account SET balance = balance + 150000 WHERE id=2;
INSERT INTO journal(id,currency)
 VALUES ('00000000-0000-0000-0000-000000000001','VND');
INSERT INTO posting VALUES
 ('00000000-0000-0000-0000-000000000001',1,'D',150000),
 ('00000000-0000-0000-0000-000000000001',2,'C',150000);
COMMIT;
-- Kết quả chỉ cho lần chạy đầu trên dữ liệu seed.
SELECT id,balance FROM account ORDER BY id;`,expected:'A = 850.000, B = 350.000, tổng vẫn 1.200.000; tổng D = C = 150.000. Không chạy lặp như một API idempotent.',explain:['FOR UPDATE theo thứ tự ID thống nhất giảm nguy cơ deadlock giữa các luồng chuyển chéo cùng giao thức.', 'Thử thay COMMIT bằng ROLLBACK trên dữ liệu mới để thấy toàn bộ thay đổi được hủy.', 'Trong Spring, đặt tương đương vào service @Transactional và dùng repository/JdbcTemplate tham gia cùng transaction manager.']}],
    lab:['Chạy migration, seed và chuyển tiền trên DB lab mới; xác minh tổng tiền.','Cố ý làm INSERT posting cuối lỗi, rollback và kiểm tra cả hai balance giữ nguyên.','Viết service chuyển tiền bằng JdbcTemplate hoặc JPA với ranh giới transaction rõ.','Viết bảng kiểm: amount dương, khác account, đúng currency, đủ tiền và có quyền.'],
    checks:['Hai số dư cùng thay đổi hoặc cùng giữ nguyên sau rollback.','Mỗi journal có D = C và lịch sử không bị sửa để che lỗi.','Cuối ngày 1 giải thích được HTTP → Service → DB transaction → response.'],
    senior:'Balance là trạng thái phục vụ truy vấn nhanh; postings là lịch sử để kiểm tra và khôi phục. Bảo vệ cả hai trong cùng giao dịch và kiểm tra tính nhất quán.',
    interview:['Tại sao @Transactional không tự ngăn mọi lost update?','Sửa một journal sai bằng cách nào mà vẫn giữ audit trail?'],
    quiz:[
      {q:'Chuyển A→B và tạo postings nên ở đâu?',options:['Bốn transaction độc lập','Cùng local transaction nếu cùng DB','Trong frontend','Chỉ trong Redis'],answer:1,why:'Đảm bảo cập nhật số dư và lịch sử không bị commit một phần.'},
      {q:'CHECK amount > 0 trên posting có bảo đảm tổng D = C?',options:['Có','Không, đó là bất biến nhiều dòng','Chỉ khi 2 thread','Chỉ khi có PK'],answer:1,why:'Constraint đó kiểm tra từng dòng; cần bảo vệ tính cân bằng ở luồng ghi và/hoặc cơ chế DB phù hợp.'}
    ],sources:[['Spring transaction annotations','https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html'],['PostgreSQL locking','https://www.postgresql.org/docs/17/explicit-locking.html']]
  }
);

window.FINANCE_BOOTCAMP.lessons.push(
  {
    id:'FB09',day:2,slot:1,title:'Locking và idempotency: một ý định chỉ ghi tiền một lần',level:'Senior',links:['D3','S3','S2'],
    outcome:'Phân biệt ba vấn đề: kiểm soát số dư, bảo vệ retry và tránh deadlock; thiết kế key có scope và payload hash.',
    story:'Mobile gửi lại cùng lệnh chuyển sau khi mất response. Hai request có thể chạy trên hai pod. Khóa số dư bảo vệ trừ quá tiền nhưng không tự nhận biết đây là cùng ý định.',
    theory:[
      ['Optimistic và pessimistic','@Version phát hiện phiên bản đã thay đổi; cần rollback và cân nhắc retry toàn use case với dữ liệu mới. SELECT FOR UPDATE giữ khóa đến kết thúc transaction; phù hợp vùng cập nhật ngắn, có timeout. Atomic conditional UPDATE kiểm tra và cập nhật một dòng trong một câu lệnh. Mỗi cách có miền áp dụng và giới hạn.'],
      ['Key theo ý định','Phạm vi key gồm người gọi và endpoint/use case. Lưu request_hash được tính trên các trường nghiệp vụ chuẩn hóa: from, to, amount, currency. Không hash raw JSON vì thứ tự field và 100.0/100 có thể khác biểu diễn. Cùng key khác hash trả conflict.'],
      ['Claim bằng constraint','INSERT key với UNIQUE/PK trong cùng transaction nghiệp vụ. ON CONFLICT DO NOTHING và kiểm tra affected rows để xác định bên thắng. Bên còn lại đọc kết quả đã commit. Không catch lỗi duplicate của PostgreSQL rồi tiếp tục transaction đang ở trạng thái aborted.'],
      ['Thất bại và thời hạn','Nếu local transaction rollback, key trong cùng transaction cũng rollback, retry có thể thử lại. Kết quả đã commit phải lưu bền vững đủ thời gian retry được hỗ trợ. Nếu cần ghi nhận cả lỗi nghiệp vụ hoặc chạy async, thiết kế state machine riêng, lease/owner và cơ chế khôi phục PENDING.']
    ],
    examples:[{title:'V3__idempotency.sql — key gắn người gọi',kind:'SQL PostgreSQL 17 · tiếp nối FB08',lang:'sql',code:`CREATE TABLE idempotency_record (
    owner_subject VARCHAR(120) NOT NULL,
    operation VARCHAR(40) NOT NULL,
    idem_key VARCHAR(120) NOT NULL,
    request_hash CHAR(64) NOT NULL,
    status VARCHAR(16) NOT NULL CHECK (status IN ('PENDING','COMPLETED')),
    journal_id UUID REFERENCES journal(id),
    PRIMARY KEY (owner_subject, operation, idem_key)
);
-- Claim trong cùng transaction với chuyển tiền:
INSERT INTO idempotency_record
 (owner_subject,operation,idem_key,request_hash,status)
VALUES ('alice','TRANSFER','intent-001',repeat('a',64),'PENDING')
ON CONFLICT DO NOTHING;
-- repeat('a',64) chỉ là hash giả cho lab; không dùng trong backend thật.`,expected:'Chỉ một transaction claim được key. hash thực tế phải do server tính từ request đã chuẩn hóa.',explain:['Bên thắng ghi balance, journal, postings và đổi COMPLETED trước commit.', 'Bên thua chỉ trả lại journal khi hash khớp và trạng thái hợp lệ.']},
    {title:'Luồng xử lý chuyển tiền có retry',kind:'Pseudocode · cần triển khai và test trong service',lang:'text',code:`BEGIN local transaction
  INSERT claim ON CONFLICT DO NOTHING
  nếu không claim được:
    đọc record theo cùng owner + operation + key
    hash khác -> CONFLICT
    COMPLETED -> trả journal cũ
  nếu claim được:
    khóa account theo ID tăng dần
    kiểm tra owner, currency và số dư
    cập nhật balance + journal + postings
    cập nhật claim thành COMPLETED, lưu journal_id
COMMIT trước khi trả HTTP
Mất response -> request lặp cùng key lấy lại kết quả cũ`,expected:'Hai request cùng key chỉ tạo một journal. Hai key khác nhau vẫn là hai ý định cần kiểm tra số dư độc lập.',explain:['Key không thay khóa số dư; khóa số dư không thay key.', 'Cùng key đang xử lý async cần chính sách 202/409 hoặc chờ hữu hạn, không chờ vô hạn.']}],
    lab:['Chạy đồng thời 20 request cùng key và 20 request khác key trên số dư giới hạn.','Kiểm tra số journal, tổng D/C và số dư, không chỉ HTTP status.','Gửi cùng key nhưng khác amount; sau đó thử mất response và gọi lại.','Mô tả hai request chuyển chéo A→B, B→A và thứ tự khóa thống nhất.'],
    checks:['Một key hợp lệ tạo đúng một journal đã commit.','Cùng key khác payload bị từ chối.','Không retry từng SQL riêng lẻ sau khi transaction đã abort.'],
    senior:'Phân biệt idempotency của API, producer Kafka và consumer DB. Chúng bảo vệ những phạm vi hiệu ứng khác nhau.',
    interview:['Retry OptimisticLockException nên bắt đầu từ đâu?','Tại sao Redis SETNX chưa đủ để chống chuyển tiền trùng bền vững?'],
    quiz:[
      {q:'Hai request có key khác nhau nhưng cùng tài khoản cần gì?',options:['Chỉ idempotency','Vẫn phải kiểm soát số dư đồng thời','Chỉ frontend','Không cần transaction'],answer:1,why:'Đây có thể là hai ý định thật; phải bảo vệ invariant đủ tiền.'},
      {q:'Cùng key nhưng thay amount nên làm gì?',options:['Dùng amount mới','Từ chối conflict theo hợp đồng','Bỏ qua owner','Sinh key mới phía server âm thầm'],answer:1,why:'Key gắn với nội dung của một ý định; tái dùng cho nội dung khác là lỗi hợp đồng.'}
    ],sources:[['PostgreSQL INSERT ON CONFLICT','https://www.postgresql.org/docs/17/sql-insert.html'],['PostgreSQL locking','https://www.postgresql.org/docs/17/explicit-locking.html']]
  },
  {
    id:'FB10',day:2,slot:2,title:'Spring Security, JWT và quyền sở hữu tài khoản',level:'Middle → Senior',links:['K1','K5','F1'],
    outcome:'Thiết kế xác thực Bearer JWT và kiểm tra ownership; phân biệt token hợp lệ với quyền thực hiện nghiệp vụ.',
    story:'Alice đổi fromId thành tài khoản của Bob. JWT vẫn hợp lệ nhưng server phải từ chối. Chỉ kiểm tra logged-in là nguyên nhân phổ biến của BOLA/IDOR.',
    theory:[
      ['Authentication và authorization','Authentication xác định chủ thể; authorization xác định hành động trên tài nguyên. JWT có chữ ký hợp lệ chưa nói tài khoản thuộc người gọi. Lấy subject từ principal đã xác thực, không tin owner_subject trong JSON.'],
      ['JWT và claim','Dùng Resource Server kiểm tra chữ ký và issuer theo cấu hình; kiểm tra thời hạn và audience mong đợi. Token ký không đồng nghĩa payload được mã hóa: không nhét thông tin nhạy cảm vào claim. Scope/role hỗ trợ kiểm tra chức năng nhưng không thay ownership.'],
      ['Cookie và Bearer','Ví dụ chọn API stateless chỉ nhận Bearer qua Authorization, không dùng cookie tự động kèm để xác thực. Với session/cookie hoặc BFF cần phân tích CSRF riêng. CORS chỉ quy định trình duyệt được đọc response từ origin nào; không phải cơ chế xác thực API.'],
      ['Bảo vệ dữ liệu','Không log access token, mật khẩu hoặc đầy đủ số tài khoản. Dùng HTTPS cho kênh truyền. Audit ghi actor, action, resource, outcome và traceId; lưu theo chính sách truy cập và thời hạn của tổ chức.']
    ],
    examples:[{title:'SecurityConfig.java — cấu hình Resource Server cho API Bearer',kind:'Trích đoạn Spring · cần starter-security và oauth2-resource-server',lang:'java',code:`@Configuration
@EnableWebSecurity
class SecurityConfig {
    @Bean
    SecurityFilterChain api(HttpSecurity http) throws Exception {
        return http
            // Chỉ cho API stateless Bearer; không áp dụng nguyên xi cho cookie login.
            .csrf(csrf -> csrf.disable())
            .sessionManagement(s -> s.sessionCreationPolicy(
                SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(a -> a
                .requestMatchers("/actuator/health/liveness").permitAll()
                .anyRequest().authenticated())
            .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
            .build();
    }
}`,expected:'Request không có Bearer hợp lệ bị 401. Cần issuer-uri thật trong môi trường lab và validator audience; đoạn này chưa cấp quyền chuyển tiền.',explain:['Imports lấy từ Spring Security và Spring context; cấu hình audience bằng property hỗ trợ hoặc OAuth2TokenValidator theo phiên bản đang dùng.', 'Token hợp lệ vẫn phải qua ownership/domain check.']},
    {title:'Ownership check trong use case',kind:'Trích đoạn service · AccountRow là DTO của bạn',lang:'java',code:`void requireOwner(String authenticatedSubject, AccountRow from) {
    if (!from.ownerSubject().equals(authenticatedSubject))
        throw new AccessDeniedException("Account not accessible");
}
// authenticatedSubject lấy từ Jwt.getSubject(), không lấy từ body.
// Gọi trong transaction đang kiểm tra tài khoản nguồn.
// Quy định sản phẩm riêng cho người được ủy quyền hoặc tài khoản doanh nghiệp.`,expected:'Alice không thể trừ tiền tài khoản Bob dù sửa fromId trong request.',explain:['Có thể query theo id và owner để giới hạn dữ liệu trả về.', 'Kiểm tra role chuyển tiền vẫn cần bổ sung theo chính sách.']}],
    lab:['Dùng IdP lab hoặc JWT test support; không tạo token bằng khóa production.','Gọi API không token, token hết hạn, sai audience, token của Bob và đúng token Alice.','Viết test ownership cho fromId và API GET transfer.','Quét log thử nghiệm để bảo đảm không chứa Bearer token.'],
    checks:['Thiếu xác thực bị 401; sai quyền bị từ chối theo hợp đồng.','Owner không được lấy từ dữ liệu người dùng tự khai.','Giải thích được khi nào cần CSRF.'],
    senior:'Chốt mô hình trust boundary và phân quyền trước khi chọn thuật toán ký. API nội bộ vẫn cần kiểm tra quyền phù hợp.',
    interview:['JWT hợp lệ có đủ để trừ tiền từ account bất kỳ không?','CORS có ngăn script ngoài trình duyệt gọi API không?'],
    quiz:[
      {q:'Nguồn xác định người gọi đáng tin trong API là gì?',options:['owner trong JSON','Principal được xác thực','Query param userId','Header bất kỳ do client gửi'],answer:1,why:'Principal do cơ chế xác thực thiết lập; các trường tự khai cần được kiểm tra.'},
      {q:'JWT được ký thì payload có bí mật không?',options:['Luôn bí mật','Không, ký khác mã hóa','Chỉ khi dài','Có nếu Base64'],answer:1,why:'Base64URL là biểu diễn; JWS bảo vệ tính toàn vẹn/xác thực chứ không che nội dung.'}
    ],sources:[['Spring Security JWT','https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html']]
  },
  {
    id:'FB11',day:2,slot:3,title:'Redis: cache danh mục, giới hạn tải và lỗi nhất quán',level:'Middle → Senior',links:['D4','D5'],
    outcome:'Áp dụng cache-aside có phạm vi rõ; hiểu TTL/invalidation và vì sao không lấy cache làm sổ tiền.',
    story:'Tỷ giá hiển thị cũ vài giây có thể chấp nhận theo hợp đồng, nhưng tỷ giá chốt giao dịch phải có quoteId và hiệu lực rõ. Cache số dư cũ cũng không thể cấp phép chi tiền.',
    theory:[
      ['Cache-aside','Đọc cache, miss thì đọc DB rồi cache có TTL. Sau cập nhật thành công, vô hiệu hóa hoặc cập nhật cache theo chính sách. Giao thoa giữa read-fill và write-invalidate vẫn có thể tạo dữ liệu cũ; TTL chỉ giới hạn một phần, không tự tạo strong consistency.'],
      ['Đối tượng phù hợp','Cache danh mục ngân hàng, cấu hình hiển thị và dữ liệu có mức stale cho phép. Chuyển tiền phải kiểm tra số dư tại nguồn dữ liệu chính thức. Quote giao dịch cần version/quoteId và trạng thái hiệu lực, không chỉ GET tỷ giá mới nhất.'],
      ['Chống bão cache','TTL jitter giảm hết hạn đồng loạt; request coalescing/single-flight giảm nhiều request cùng tải một key. Negative cache cần TTL ngắn và thận trọng. Khi Redis lỗi, fallback có giới hạn để không đẩy toàn bộ tải vào DB.'],
      ['Atomic Lua có phạm vi','Lua có thể gộp kiểm tra và tăng bộ đếm Redis. Trong Redis Cluster, các key của một script cần cùng hash slot. Atomic Redis không phải atomic Redis + PostgreSQL; hạn mức tiền bền vững cần cơ chế DB/đối soát phù hợp.']
    ],
    examples:[{title:'Cache-aside cho tên ngân hàng',kind:'Pseudocode · cần serializer, timeout và fallback hữu hạn',lang:'text',code:`GET bank:name:970xxx
nếu hit -> trả tên đã cache
nếu miss -> đọc bảng bank_catalog
  nếu có -> SET key value EX (300 + jitter 0..60 giây)
  nếu không -> negative cache ngắn theo chính sách
khi cập nhật catalog:
  COMMIT DB trước
  xóa key; nếu lỗi invalidation -> retry/outbox theo nhu cầu
Không dùng giá trị cache này để quyết định ghi sổ tiền.`,expected:'Các lần đọc sau giảm query DB. Test phải bao gồm cập nhật, key hết hạn và Redis ngừng hoạt động.',explain:['Cache stale có thể chấp nhận cho tên hiển thị theo SLA đã chốt.', 'Không log dữ liệu nhạy cảm trong cache key.']},
    {title:'Rate limit đếm request theo cửa sổ cố định',kind:'Redis Lua · một key · minh họa hạn mức kỹ thuật',lang:'lua',code:`local current = tonumber(redis.call('GET', KEYS[1]) or '0')
local limit = tonumber(ARGV[1])
if current >= limit then return 0 end
current = redis.call('INCR', KEYS[1])
if current == 1 then
    redis.call('EXPIRE', KEYS[1], tonumber(ARGV[2]))
end
return 1`,expected:'Với limit=10 và TTL=60, tối đa 10 lần được chấp nhận trong cửa sổ tính từ lần đầu. Đây không phải sliding window hay hạn mức chi tiền.',explain:['INCR và EXPIRE cùng script tránh key đếm đầu tiên bị mất TTL do tiến trình chết giữa hai lệnh.', 'Cửa sổ cố định có thể tạo burst ở biên; thuật toán cần theo yêu cầu thực.']}],
    lab:['Chọn dữ liệu cache có mức stale cho phép và viết chính sách TTL.','Cho 50 request cùng miss một key, đo số lượt đọc DB.','Test Redis down: timeout ngắn, fallback giới hạn và metrics riêng.','Chạy script với 20 request đồng thời, limit 10; giải thích giới hạn cửa sổ.'],
    checks:['Phân biệt cache và nguồn sự thật tiền tệ.','Đo được hit/miss và số query DB.','Không dùng bộ đếm cache làm bằng chứng duy nhất về hạn mức tiền.'],
    senior:'Tối ưu hit rate cùng với tính đúng khi lỗi. Cache không được làm luồng chuyển tiền mất khả năng bảo vệ bất biến.',
    interview:['Xóa cache sau commit đã loại bỏ mọi race chưa?','Atomic Lua bảo vệ được những tài nguyên nào?'],
    quiz:[
      {q:'Lua Redis atomic có bao phủ SQL transaction?',options:['Có','Không','Có khi nhiều pod','Có nếu dùng TTL'],answer:1,why:'Atomicity của script chỉ trong phạm vi Redis, không tự phối hợp DB khác.'},
      {q:'Khi Redis lỗi, fallback không giới hạn có rủi ro gì?',options:['Không có','DB bị tải dồn và lỗi lan truyền','Tăng tính nhất quán tự động','Không còn timeout'],answer:1,why:'Cache thường che tải lớn; fallback cần giới hạn và quan sát.'}
    ],sources:[['Redis scripting','https://redis.io/docs/latest/develop/programmability/eval-intro/']]
  },
  {
    id:'FB12',day:2,slot:4,title:'Kafka, outbox và consumer không tạo hiệu ứng trùng',level:'Senior',links:['M2','M3'],
    outcome:'Giải thích dual-write, thứ tự theo partition và cách cập nhật DB an toàn khi message được giao lại.',
    story:'DB báo chuyển tiền thành công nhưng gửi Kafka thất bại; khách không nhận thông báo. Nếu gửi Kafka trước rồi DB rollback, sự kiện lại thông báo một giao dịch không tồn tại.',
    theory:[
      ['Kafka theo partition','Key ảnh hưởng partition; thứ tự được bảo đảm trong phạm vi partition theo mô hình ghi/đọc phù hợp, không phải thứ tự toàn topic. Consumer group phân công partition; tăng worker vượt số partition không tự tăng song song đọc trong cùng group.'],
      ['Outbox','Ghi nghiệp vụ và outbox trong một DB transaction. Relay/CDC phát event sau đó, với cơ chế retry. Có thể gửi event thành công rồi chết trước khi đánh dấu sent, nên event vẫn có thể lặp. Outbox bảo vệ việc lưu ý định phát, không bảo đảm end-to-end chỉ một hiệu ứng trong mọi hệ thống.'],
      ['Inbox/dedup consumer','Trong transaction consumer, INSERT event_id vào inbox bằng unique constraint; nếu mới thì cập nhật read model, nếu trùng thì không tạo hiệu ứng mới. Commit DB rồi mới xác nhận offset. Khi crash giữa hai bước, đọc lại event là bình thường.'],
      ['Retry và thứ tự','Retry/DLT giúp cô lập lỗi cố định nhưng có thể ảnh hưởng thứ tự nghiệp vụ. Nếu update trạng thái cần version, từ chối event cũ hoặc thiết kế state transition phù hợp. Giám sát lag, tuổi outbox, DLT và số duplicate.']
    ],
    examples:[{title:'V4__events.sql — outbox và inbox',kind:'SQL PostgreSQL 17',lang:'sql',code:`CREATE TABLE outbox_event (
    event_id UUID PRIMARY KEY,
    aggregate_id BIGINT NOT NULL,
    event_type VARCHAR(80) NOT NULL,
    payload JSONB NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    sent_at TIMESTAMPTZ
);
CREATE TABLE inbox_event (
    consumer_name VARCHAR(80) NOT NULL,
    event_id UUID NOT NULL,
    processed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (consumer_name, event_id)
);
-- outbox INSERT phải ở cùng transaction tạo journal.`,expected:'Một journal thành công có event tương ứng được lưu; consumer có thể nhận event đó nhiều lần nhưng dedup theo event_id.',explain:['consumer_name cho phép nhiều nhóm xử lý cùng một event mà không chặn nhau.', 'Không dùng timestamp làm eventId hoặc sinh eventId mới cho mỗi lần relay retry.']},
    {title:'Consumer cập nhật DB',kind:'Pseudocode · side effect nằm trong cùng DB',lang:'text',code:`BEGIN DB transaction
  INSERT inbox(consumer_name,event_id) ON CONFLICT DO NOTHING
  nếu affected rows = 1:
    cập nhật read_model hoặc tạo notification_job trong DB
  nếu affected rows = 0:
    bỏ qua hiệu ứng đã xử lý
COMMIT DB
ACK / commit offset
Nếu worker gửi SMS bên ngoài: notification_job cần lifecycle riêng;
inbox không tự làm API gửi SMS của đối tác exactly-once.`,expected:'Crash sau DB commit trước offset: nhận lại message nhưng không ghi read_model lần hai.',explain:['Không gọi SMS rồi coi việc inbox commit là bằng chứng SMS chỉ gửi một lần.', 'Producer idempotence có phạm vi riêng, không thay dedup ở DB đích.']}],
    lab:['Bổ sung outbox vào cùng transaction FB08, dùng eventId cố định.','Giả lập relay gửi event hai lần và consumer dừng sau DB commit.','Viết kịch bản event sai schema đi DLT có reason và công cụ replay.','Trình bày key partition phù hợp, chỉ rõ vì sao không có ordering toàn cục.'],
    checks:['Rollback nghiệp vụ đồng thời rollback outbox.','Nhận trùng event không tạo hiệu ứng DB lần hai.','Nêu được trường hợp gọi hệ thống ngoài vẫn có thể lặp.'],
    senior:'Hỏi chính xác hiệu ứng nào cần một lần, trong datastore nào và crash ở đâu. Từ “exactly-once” luôn cần phạm vi.',
    interview:['Outbox còn có thể phát duplicate không?','Commit offset trước DB có nguy cơ gì?'],
    quiz:[
      {q:'Relay chết sau send nhưng trước sent_at có thể gây gì?',options:['Không có event','Event được gửi lại','Kafka tự rollback DB','Inbox tự biến mất'],answer:1,why:'Relay chưa ghi nhận đã gửi; consumer cần chấp nhận delivery lặp.'},
      {q:'Inbox và read_model cần nằm ở đâu để atomic?',options:['Hai DB không phối hợp','Cùng local transaction DB','Trong browser','Một Redis GET và một SQL UPDATE rời'],answer:1,why:'Nếu hai thao tác tách commit, vẫn có cửa sổ mất hoặc lặp hiệu ứng.'}
    ],sources:[['Apache Kafka design','https://kafka.apache.org/41/design/design/']]
  }
);

window.FINANCE_BOOTCAMP.lessons.push(
  {
    id:'FB13',day:2,slot:5,title:'Thanh toán ngoài: state machine, timeout và đối soát',level:'Senior',links:['M4','M5','B3','B4'],
    outcome:'Phân biệt thất bại xác định với kết quả chưa rõ; xử lý callback trùng/muộn mà không hoàn tiền hai lần.',
    story:'Đối tác đã nhận lệnh nhưng response bị mất. Nếu tự hoàn tiền khi timeout, khách có thể vừa được đối tác thanh toán vừa nhận lại tiền trong hệ thống.',
    theory:[
      ['Trạng thái rõ ràng','Mô hình đơn giản: CREATED → HELD → SUBMITTED → SUCCEEDED / REJECTED / UNKNOWN. Hold giảm số dư khả dụng nhưng chưa kết luận đã thanh toán cuối cùng. UNKNOWN cần inquiry/reconciliation, không được tự ánh xạ thành REJECTED.'],
      ['Tách pha giao dịch','Transaction 1 ghi ý định và hold, commit; gọi đối tác với reference/idempotency key ổn định; transaction 2 ghi kết quả. Process chết giữa các bước được phục hồi bằng trạng thái bền vững và worker. Không coi in-memory Future là nguồn trạng thái chính thức.'],
      ['Callback an toàn','Xác minh chữ ký theo đúng đặc tả đối tác trên raw body, kiểm tra giới hạn thời gian/replay, providerTxnId, amount, currency và reference. Không tin trường status hoặc IP riêng lẻ. Chuyển trạng thái có điều kiện và chống hiệu ứng trùng bằng constraint.'],
      ['Đối soát và bù trừ','Giao dịch chưa rõ được so với nguồn đối tác có thẩm quyền, xử lý cut-off và dữ liệu đến muộn. Hoàn tiền bằng bút toán đảo có reference và idempotency riêng, không xóa journal gốc. Saga là chuỗi local transaction cùng hành động bù, không tự cung cấp isolation của một transaction chung.']
    ],
    examples:[{title:'TransitionDemo.java — không cho kết quả cuối bị ghi đè',kind:'Java độc lập · minh họa state transition',lang:'java',code:`public class TransitionDemo {
    enum State { SUBMITTED, UNKNOWN, SUCCEEDED, REJECTED }
    static State apply(State current, State incoming) {
        if (current == State.SUCCEEDED || current == State.REJECTED) {
            if (current == incoming) return current; // duplicate
            throw new IllegalStateException("Conflicting final result");
        }
        return switch (incoming) {
            case SUCCEEDED, REJECTED, UNKNOWN -> incoming;
            default -> throw new IllegalArgumentException("Invalid result");
        };
    }
    public static void main(String[] args) {
        State state = apply(State.SUBMITTED, State.UNKNOWN);
        state = apply(state, State.SUCCEEDED);
        System.out.println(apply(state, State.SUCCEEDED));
    }
}`,expected:'SUCCEEDED. Kết quả cuối xung đột cần điều tra; ví dụ không tự chọn bên thắng. Backend cần atomic DB transition và ghi tiền trong cùng transaction.',explain:['Đây chỉ là hàm trạng thái, không gọi cổng thật và không verify chữ ký.', 'Bổ sung transition của sản phẩm như reversal/refund thành giao dịch riêng.']},
    {title:'Ma trận lỗi cần thuộc khi phỏng vấn',kind:'Kịch bản và hành động · theo hợp đồng đối tác',lang:'text',code:`Đối tác từ chối rõ ràng -> REJECTED -> giải phóng hold một lần
Read timeout / response mất -> UNKNOWN -> inquiry / đối soát
Callback thành công hợp lệ -> SUCCEEDED -> capture một lần
Callback lặp cùng nội dung -> trả ACK, không ghi tiền thêm
Callback trái kết quả cuối -> giữ chứng cứ, điều tra xung đột
Chưa gọi đối tác vì circuit breaker -> xử lý theo trạng thái đã lưu
Không suy đoán mọi lỗi mạng đều chứng minh đối tác chưa xử lý.`,expected:'Mỗi trạng thái có owner, hạn xử lý, định danh và bước phục hồi tiếp theo.',explain:['Chỉ ACK callback sau khi đã lưu an toàn theo hợp đồng; xử lý đồng bộ hoặc durable queue tùy thiết kế.', 'Đối soát chốt kết quả dựa trên dữ liệu thẩm quyền và quy tắc nghiệp vụ.']}],
    lab:['Vẽ sequence ba pha và đánh dấu mọi điểm process có thể chết.','Dùng fake provider/WireMock tạo success, reject và timeout sau khi đã nhận request.','Gửi callback lặp và callback xung đột; kiểm tra số journal.','Thiết kế job quét UNKNOWN có giới hạn retry, backoff và danh sách cần xử lý tay.'],
    checks:['Timeout không bị chuyển thành thất bại chắc chắn.','Mỗi capture/release/reversal được chống trùng.','Không giữ DB lock trong lúc chờ HTTP đối tác.'],
    senior:'Tách chính sách nghiệp vụ khỏi triệu chứng mạng. Bằng chứng request chưa được gửi, request đã được nhận và giao dịch đã được hạch toán là ba mức khác nhau.',
    interview:['Có nên retry ngay khi read timeout?','Saga khác rollback của transaction DB ở điểm nào?'],
    quiz:[
      {q:'Read timeout chứng minh điều gì?',options:['Đối tác chưa xử lý','Chưa nhận được kết quả trong hạn','Đã hoàn tiền','Không cần đối soát'],answer:1,why:'Đối tác có thể đã hoàn tất nhưng response bị mất.'},
      {q:'Sửa hạch toán sai nên làm gì?',options:['Xóa journal gốc','Tạo bút toán điều chỉnh/đảo có reference và quyền hợp lệ','Sửa log','Đặt balance về 0'],answer:1,why:'Giữ lịch sử để audit và đối soát; hành động điều chỉnh cũng cần idempotency.'}
    ],sources:[['Kafka external effect semantics','https://kafka.apache.org/41/design/design/']]
  },
  {
    id:'FB14',day:2,slot:6,title:'Kiểm thử tài chính: bất biến, đồng thời và failure injection',level:'Middle → Senior',links:['S6','A5'],
    outcome:'Xây ma trận test có assertion nghiệp vụ; phân biệt unit test với kiểm chứng transaction/constraint thật.',
    story:'Mock repository trả về đúng dữ liệu nên 95% coverage vẫn không phát hiện hai transaction làm mất cập nhật. Test cần quan sát bất biến trên đúng hạ tầng liên quan.',
    theory:[
      ['Test pyramid có mục đích','Unit test cho công thức và state transition chạy nhanh, không cần Spring. Web slice kiểm tra binding, validation, security. Integration test trên PostgreSQL thật kiểm tra constraint, transaction và isolation. End-to-end kiểm tra hợp đồng giữa các thành phần, không thay toàn bộ test nhỏ.'],
      ['Bất biến cần assert','Tổng tiền hai tài khoản không đổi với chuyển nội bộ không phí; balance không âm theo giả định; D = C; một key chỉ có một journal; event lặp không tạo hiệu ứng thêm. HTTP 200 chỉ là một quan sát, không chứng minh dữ liệu đúng.'],
      ['Concurrency test thật','Dùng barrier/latch để các worker bắt đầu gần nhau; mỗi request/worker có transaction riêng, không cùng persistence context. Giới hạn thread theo connection pool, thu thập exception và đặt timeout. Kiểm tra trạng thái sau khi tất cả worker đã kết thúc/commit.'],
      ['Failure injection','Chèn lỗi sau trừ tiền trước cộng tiền; sau DB commit trước response; sau gửi Kafka trước sent_at; sau consumer DB commit trước ACK. Mỗi điểm lỗi phải có kỳ vọng: rollback, retry an toàn hoặc đối soát. Không dùng sleep cố định để hy vọng thứ tự xảy ra đúng.']
    ],
    examples:[{title:'FeeServiceTest.java — kiểm tra biên và kết quả',kind:'JUnit 5 · dùng FeeService FB05 và starter-test',lang:'java',code:`import java.math.BigDecimal;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class FeeServiceTest {
    private final FeeService fees = new FeeService();
    @Test void minimumFee() {
        assertEquals(0, fees.quote(new BigDecimal("100"))
            .compareTo(new BigDecimal("1000")));
    }
    @Test void percentageFee() {
        assertEquals(0, fees.quote(new BigDecimal("5000000"))
            .compareTo(new BigDecimal("5000")));
    }
    @Test void rejectsNegative() {
        assertThrows(IllegalArgumentException.class,
            () -> fees.quote(new BigDecimal("-1")));
    }
}`,expected:'3 test xanh khi FeeService đúng. Đặt test cùng package với FeeService và chạy mvn test.',explain:['Assertion dùng compareTo nếu chỉ kiểm tra giá trị tiền.', 'Muốn kiểm tra cả scale của hợp đồng thì assert scale riêng.']},
    {title:'Test đồng thời — thiết kế trước khi viết code',kind:'Pseudocode integration test · PostgreSQL/Testcontainers',lang:'text',code:`seed A=100, B=0 trong DB đã commit
khởi tạo 20 worker, mỗi worker là một request/transaction
barrier cho bắt đầu cùng đợt; mỗi request chuyển 10 với key khác nhau
join tất cả worker với timeout; thu kết quả và exception
đọc lại DB bằng transaction mới:
  success = 10; A = 0; B = 100
  tổng = 100; mỗi journal có D = C
chạy lại cùng 20 key: không có journal thành công mới
test riêng 20 request cùng một key: chỉ một journal`,expected:'Kết quả nghiệp vụ được xác minh sau commit. Lỗi không đủ số dư có thể là response nghiệp vụ; lỗi hạ tầng cần phân loại riêng.',explain:['Không tạo một transaction test bao quanh mọi worker rồi kỳ vọng họ chia sẻ seed chưa commit.', 'Chạy lại test để tăng cơ hội phát hiện race nhưng không coi nhiều lần xanh là chứng minh toán học mọi interleaving.']}],
    lab:['Chạy ba unit test và thêm biên làm tròn.','Viết integration test rollback sau lỗi posting với Testcontainers PostgreSQL 17.','Triển khai ma trận đồng thời như ví dụ; không mock repository.','Dùng failure injection kiểm tra callback trùng và consumer chạy lại.'],
    checks:['Có assertion dữ liệu cuối sau commit.','Các worker thực sự có transaction độc lập.','Có test rollback và delivery lặp.'],
    senior:'Một test tốt chứng minh một rủi ro cụ thể đã được kiểm soát trong điều kiện xác định. Nêu giới hạn của môi trường thử và phần chưa được bao phủ.',
    interview:['Coverage cao có thay integration test không?','Vì sao test @Transactional có thể che lỗi xảy ra lúc commit?'],
    quiz:[
      {q:'Assertion nào có ý nghĩa hơn với chuyển tiền?',options:['Chỉ status 200','Balance, tổng tiền, journal và D=C sau commit','Số dòng code','Thời gian log in ra'],answer:1,why:'Cần kiểm tra hiệu ứng nghiệp vụ và tính nguyên tử của dữ liệu.'},
      {q:'Mock repository có tái hiện khóa PostgreSQL thật không?',options:['Có','Không','Chỉ khi coverage 100%','Chỉ khi dùng Mockito'],answer:1,why:'Khóa, constraint và isolation cần được kiểm tra với DB tương ứng.'}
    ],sources:[['Spring Boot Testcontainers','https://docs.spring.io/spring-boot/3.5/reference/testing/testcontainers.html']]
  },
  {
    id:'FB15',day:2,slot:7,title:'Hiệu năng, observability, Docker và vận hành',level:'Senior',links:['D2','D5','O1','O2','O4','O5'],
    outcome:'Điều tra API chậm theo bằng chứng; thiết kế ngân sách tài nguyên và vận hành có khả năng quan sát.',
    story:'API chuyển tiền P99 tăng lên 5 giây trong khi CPU chỉ 30%. Có thể DB lock wait hoặc connection pool đang cạn. Tăng CPU chưa chắc tác động đến nút thắt.',
    theory:[
      ['Đo theo đường đi','Chốt workload, tỷ lệ đọc/ghi, concurrency, thời gian chạy, dữ liệu và độ trễ phụ thuộc. Đo throughput, error rate và p95/p99 cùng nhau. Trace tách thời gian chờ pool, SQL, lock và HTTP; log có traceId giải thích lỗi. Không lấy số trung bình để kết luận tail latency tốt.'],
      ['SQL và dữ liệu lớn','Chọn index theo access pattern và đo EXPLAIN ANALYZE trên môi trường lab. Keyset pagination giữ cursor ổn định bằng (created_at,id). Export lớn nên stream/chunk hoặc job async. NoSQL/search dùng cho read model khi có nhu cầu cụ thể; không tự bảo đảm nhất quán với sổ tiền.'],
      ['Ngân sách tài nguyên','Tổng connection các pod phải nằm trong năng lực DB và còn dự phòng. Heap chỉ là một phần RAM container. Queue/retry cần giới hạn để tránh khuếch đại tải khi đối tác chậm. Công thức sizing là điểm bắt đầu, phải kiểm tra bằng workload thực.'],
      ['Triển khai và health','Docker image đóng gói ứng dụng; cấu hình/secret cấp theo môi trường. Readiness điều khiển nhận traffic, liveness phát hiện tiến trình cần restart. Không gắn liveness vào mọi phụ thuộc mạng. Graceful shutdown cần dừng nhận việc mới và hoàn tất/khôi phục công việc đang chạy.']
    ],
    examples:[{title:'application.yml — giá trị khởi đầu cho lab, chưa phải sizing production',kind:'Cấu hình Spring Boot · cần actuator, datasource phù hợp',lang:'yaml',code:`spring:
  jpa:
    open-in-view: false
    hibernate:
      ddl-auto: validate
  datasource:
    url: \${DB_URL}
    username: \${DB_USER}
    password: \${DB_PASSWORD}
    hikari:
      maximum-pool-size: 10
      connection-timeout: 2000
  lifecycle:
    timeout-per-shutdown-phase: 20s
server:
  shutdown: graceful
management:
  endpoint:
    health:
      probes:
        enabled: true
  endpoints:
    web:
      exposure:
        include: health,info`,expected:'Không lộ secret trong repo. Các số pool/timeout là cấu hình lab; điều chỉnh theo số pod và năng lực DB.',explain:['Chỉ expose endpoint quản trị cần thiết; metrics cần cấu hình quyền riêng khi bổ sung.', 'Giới hạn RAM container phải chừa chỗ cho metaspace, stack và native memory.']},
    {title:'Keyset cho lịch sử chuyển tiền',kind:'SQL minh họa · bảng transfer_read_model do lab tạo',lang:'sql',code:`CREATE INDEX idx_transfer_owner_time
 ON transfer_read_model(owner_subject,created_at DESC,id DESC);
SELECT id,amount,status,created_at
FROM transfer_read_model
WHERE owner_subject = :subject
  AND (created_at,id) < (:cursor_time,:cursor_id)
ORDER BY created_at DESC,id DESC
LIMIT 21;
-- Trả tối đa 20 dòng, dòng thứ 21 chỉ để biết còn trang sau.`,expected:'Cursor gồm timestamp và ID để phân định các dòng cùng thời điểm. Trang đầu bỏ điều kiện cursor.',explain:['Không tuyên bố truy vấn luôn O(1); index seek, lọc, visibility và I/O vẫn ảnh hưởng.', 'Benchmark phải ghi số bản ghi, cache nóng/lạnh, cấu hình và error rate.']}],
    lab:['Tạo workload có số lượng client và dữ liệu được ghi rõ; đo baseline.','Chèn độ trễ đối tác và quan sát pool, latency, error rate.','Chụp plan truy vấn trước/sau index và kiểm tra kết quả không đổi.','Thiết kế dashboard: request rate, p99, error rate, DB pool wait, lock wait, outbox age, Kafka lag.'],
    checks:['Có số đo trước/sau trong cùng điều kiện.','Không đưa accountId hoặc transactionId vào nhãn metrics cardinality cao.','Giải thích được readiness, liveness và memory ngoài heap.'],
    senior:'Chỉ ghi TPS hoặc tỷ lệ cải thiện vào CV khi có workload, môi trường và bằng chứng đo. Một mục tiêu SLA không phải kết quả đạt được.',
    interview:['CPU thấp nhưng API chậm thì kiểm tra gì?','Mười pod pool 100 tạo áp lực DB thế nào?'],
    quiz:[
      {q:'CPU thấp và P99 cao có thể do gì?',options:['Chắc chắn GC','Chờ pool/DB lock/đối tác, cần trace xác minh','Không có lỗi','Chỉ do frontend'],answer:1,why:'Độ trễ có thể đến từ chờ tài nguyên, không chỉ tính toán CPU.'},
      {q:'Xmx bằng memory limit container có an toàn mặc định?',options:['Có','Không, còn bộ nhớ ngoài heap','Chỉ khi Java 21','Có nếu ít request'],answer:1,why:'Process dùng cả metaspace, thread stack, direct/native memory và các phần khác.'}
    ],sources:[['Spring Boot probes','https://docs.spring.io/spring-boot/3.5/reference/actuator/endpoints.html'],['PostgreSQL EXPLAIN','https://www.postgresql.org/docs/17/using-explain.html']]
  },
  {
    id:'FB16',day:2,slot:8,title:'Capstone và phỏng vấn senior: trình bày một hệ thống có bằng chứng',level:'Senior · Tổng hợp',links:['A1','A5','A6','C1','C3','C4','C6'],
    outcome:'Demo luồng chuyển tiền, giải thích trade-off và giới hạn; có checklist nghiệm thu thay cho tuyên bố chung chung.',
    story:'Hội đồng hỏi: “Nếu DB commit rồi service chết trước khi trả response thì sao?” Bạn dùng flow, idempotency và kết quả test của chính mình để trả lời thay vì liệt kê công nghệ.',
    theory:[
      ['Chốt phạm vi','Capstone ưu tiên chuyển nội bộ một currency, không phí và không thấu chi. Chốt owner, lỗi nghiệp vụ, audit và mục tiêu tải. Bắt đầu modular monolith có transaction rõ; tách microservice khi ranh giới và nhu cầu vận hành đủ cụ thể.'],
      ['Thiết kế và tính đúng','Account giữ số dư vận hành; journal/posting giữ lịch sử; idempotency chống lặp ý định; outbox/inbox chống mất ý định phát và lặp hiệu ứng. Với thanh toán ngoài, thêm hold/state machine và reconciliation. Trình bày crash point và recovery cho từng ranh giới.'],
      ['Senior là lập luận','Nêu phương án, lý do chọn, đánh đổi, cách kiểm chứng và điều kiện phải thay đổi thiết kế. Ví dụ pessimistic locking giữ invariants đơn giản nhưng tranh chấp có thể tăng; optimistic giảm giữ khóa sớm nhưng retry tốn hơn khi contention cao.'],
      ['Bằng chứng và giao tiếp','README ghi lệnh chạy, schema, API và giả định. Có test report, workload đo, log đã che dữ liệu nhạy cảm và danh sách giới hạn. Dùng STAR để kể phần mình thực hiện; khi chưa triển khai một thành phần, nói rõ đó là bản thiết kế.']
    ],
    examples:[{title:'Sơ đồ luồng chuyển nội bộ',kind:'Kiến trúc tham chiếu · cùng một PostgreSQL',lang:'text',code:`Client --JWT + Idempotency-Key--> API
  -> validation + authorization
  -> TransferService [ONE LOCAL TRANSACTION]
       claim idempotency
       lock accounts theo ID
       validate và update balances
       insert journal + postings (D = C)
       insert outbox
       complete idempotency
  -> commit -> trả journalId
Outbox relay -> Kafka -> consumer [inbox + read model transaction]
Partner payment là luồng riêng: hold -> call -> finalize/UNKNOWN.`,expected:'Trả lời được 5 điểm crash: trước commit, sau commit trước response, sau relay send, sau consumer commit, sau partner nhận lệnh.',explain:['Không vẽ Kafka làm nơi giữ số dư chính thức trong phạm vi lab.', 'Đường đọc read model có thể trễ; API xác nhận chuyển thành công cần hợp đồng rõ.']},
    {title:'Buổi phỏng vấn thử 45 phút',kind:'Kịch bản tự luyện trong 120 phút cuối',lang:'text',code:`0–5 phút: chốt use case và invariants
5–12 phút: API, schema, phạm vi transaction
12–22 phút: race, idempotency và deadlock
22–32 phút: timeout, outbox/inbox, callback
32–40 phút: security, test, metrics và rollout
40–45 phút: trade-off và giới hạn
Sau đó: 30 phút demo/test, 30 phút sửa điểm yếu,
15 phút ghi lại câu trả lời và phần cần học tiếp.`,expected:'120 phút: 45 phỏng vấn + 30 demo + 30 sửa + 15 ghi chú. Không cộng thêm vào 32 giờ.',explain:['Dùng 35/30/40/15 như nhịp chung; riêng chặng cuối có lịch thay thế cùng tổng 120 phút.', 'Có thể ghi âm để đối chiếu diễn đạt, không cần học thuộc một bài trả lời cố định.']}],
    lab:['Demo thành công, thiếu số dư, hai request cùng key và hai request khác key.','Demo rollback khi lỗi posting và nhận lại kết quả sau mất response.','Trình bày thiết kế thanh toán UNKNOWN, event lặp và callback muộn.','Viết README bằng chứng: đã chạy phần nào, số đo nào, thành phần nào mới là thiết kế.'],
    checks:['Có thể mô tả và demo bất biến tổng tiền và D=C.','Có thể giải thích retry tại từng ranh giới.','Hồ sơ không nhận số liệu minh họa thành kết quả cá nhân.'],
    senior:'Nếu chưa biết, nêu dữ liệu cần thu thập và cách kiểm chứng. Lập luận có điều kiện rõ đáng tin hơn một câu khẳng định tuyệt đối.',
    interview:['Tại sao chưa tách thành 10 microservices?','Nếu phải hỗ trợ chuyển khác currency hoặc khác DB, thiết kế nào cần thay đổi?'],
    quiz:[
      {q:'Bằng chứng nào phù hợp để nói đã đạt 500 TPS?',options:['Slide đặt mục tiêu 500 TPS','Workload + môi trường + thời gian + error rate/latency đo được','Tăng số thread','Kafka có nhiều partition'],answer:1,why:'Kết quả phải được đo với điều kiện cụ thể; con số mục tiêu không phải thành tích.'},
      {q:'Trong 32 giờ cần chứng minh điều gì trước?',options:['Đã là senior trong mọi tình huống','Hiểu nền tảng, demo invariants và giải thích giới hạn','Dùng càng nhiều công nghệ càng tốt','Không cần test nếu hiểu lý thuyết'],answer:1,why:'Mục tiêu học có thể kiểm chứng bằng sản phẩm và khả năng lập luận, không bằng nhãn trình độ.'}
    ],sources:[['PostgreSQL transactions','https://www.postgresql.org/docs/17/tutorial-transactions.html']]
  }
);



window.FINANCE_BOOTCAMP.lessons.sort((a,b) => a.day-b.day || a.slot-b.slot);

/* Phần đọc chính: cơ chế, phân biệt khái niệm và vấn đáp lý thuyết. */
window.FINANCE_THEORY = {
  FB01: {
    title: 'Nền tảng Java: kiểu dữ liệu, tham chiếu, hàm và thời gian',
    outcome: 'Phân biệt kiểu nguyên thủy và tham chiếu, hiểu truyền tham số, exception và mô hình thời gian trong nghiệp vụ tài chính.',
    mechanism: [
      ['Java truyền tham số như thế nào?', 'Java luôn truyền theo giá trị. Với biến nguyên thủy, giá trị số được sao chép; với biến tham chiếu, giá trị tham chiếu được sao chép. Vì thế method có thể sửa trạng thái object được hai nơi cùng tham chiếu, nhưng việc gán tham số sang object khác không thay biến của bên gọi. Đây là lý do cần phân biệt sửa đối tượng với gán lại biến. Trong tài chính, object mutable được chia sẻ có thể làm dữ liệu thay đổi ngoài dự kiến.'],
      ['Từ dữ liệu đầu vào đến hợp đồng của hàm', 'Một hàm có hợp đồng gồm tiền điều kiện, kết quả và cách báo lỗi. Tiền điều kiện có thể là amount dương và currency được hỗ trợ; hậu điều kiện có thể là phí không âm. Exception biểu thị hàm không thể trả kết quả bình thường theo hợp đồng. Checked exception bắt buộc bên gọi xử lý hoặc khai báo ở mức biên dịch; unchecked exception không có yêu cầu đó. Phân loại exception không thay cho quyết định nghiệp vụ và không tự xác định có nên retry.']
    ],
    compare: [['Primitive và reference', 'Primitive giữ giá trị kiểu cơ bản; reference định vị một object hoặc null.', 'Chọn kiểu phải bảo vệ cả độ chính xác và ngữ nghĩa như mã tài khoản có số 0 đầu.'], ['== và equals', 'Với object, == so danh tính tham chiếu; equals theo định nghĩa tương đương của lớp.', 'Hai object chứa cùng mã giao dịch có thể vẫn khác tham chiếu.'], ['LocalDate và Instant', 'LocalDate là ngày lịch; Instant là thời điểm.', 'Ngày hạch toán và thời điểm nhận lệnh là hai trường khác nhau.']],
    oral: [['Java có truyền object bằng tham chiếu không?', 'Java truyền bản sao của giá trị tham chiếu. Sửa object có thể được bên gọi nhìn thấy; gán tham số sang object khác thì không làm đổi biến của bên gọi.'], ['Vì sao ngày nghiệp vụ khác thời điểm kỹ thuật?', 'Ngày nghiệp vụ phụ thuộc quy tắc chốt sổ, lịch và múi giờ. Một sự kiện có Instant cố định nhưng có thể thuộc ngày nghiệp vụ khác tùy quy tắc sản phẩm.']],
    takeaways: ['Chọn kiểu theo ngữ nghĩa và miền giá trị.', 'Tách danh tính object khỏi tương đương giá trị.', 'Thời gian cần quy tắc múi giờ và ngày nghiệp vụ rõ ràng.']
  },
  FB02: {
    title: 'OOP, bất biến và mô hình tiền tệ',
    outcome: 'Hiểu encapsulation, abstraction, composition, invariant và cách biểu diễn tiền có ngữ nghĩa.',
    mechanism: [
      ['OOP bảo vệ quy tắc thay vì chỉ gom getter/setter', 'Encapsulation che giấu cách lưu trạng thái và chỉ cho phép thay đổi qua hành vi hợp lệ. Abstraction mô tả khả năng cần dùng mà không buộc bên gọi biết chi tiết triển khai. Polymorphism cho phép nhiều triển khai tuân theo cùng hợp đồng. Composition lắp ghép các khả năng, tránh kế thừa chỉ để tái sử dụng vài dòng code. Một tài khoản có hành vi phong tỏa hoặc ghi nợ nên tự bảo vệ quy tắc của nó thay vì để mọi bên đặt balance tùy ý.'],
      ['Value object và entity có tiêu chí bằng nhau khác nhau', 'Entity được nhận diện bằng danh tính ổn định trong vòng đời; hai ảnh chụp của cùng tài khoản vẫn là một thực thể nghiệp vụ dù số dư khác. Value object được nhận diện bởi giá trị: amount và currency tạo nên Money. Bất biến giúp value object dễ chia sẻ và lập luận, nhưng không tự bảo vệ một chuỗi cập nhật database. Với BigDecimal, tính chính xác thập phân không loại bỏ yêu cầu chọn scale, rounding và thời điểm làm tròn.']
    ],
    compare: [['Entity và value object', 'Entity theo danh tính; value object theo nội dung.', 'AccountId không đổi khi balance đổi; Money đổi khi amount hoặc currency đổi.'], ['Immutability và thread safety', 'Immutable giảm rủi ro trạng thái bị sửa; thread safety còn phụ thuộc toàn bộ giao thức sử dụng.', 'Money immutable không làm phép đọc-trừ-ghi tài khoản thành nguyên tử.'], ['Scale và precision', 'Scale biểu diễn bậc thập phân; precision là số chữ số có nghĩa.', 'Phải kiểm soát cả giới hạn lưu trữ và quy tắc làm tròn.']],
    oral: [['Tại sao BigDecimal chưa đủ để tạo mô hình tiền?', 'Nó chỉ biểu diễn một số thập phân. Currency, điều kiện làm tròn, đơn vị và giới hạn nghiệp vụ cần được đặt trong mô hình hoặc hợp đồng sản phẩm.'], ['SOLID có bắt buộc mỗi class có một interface không?', 'Không. SOLID hướng tới trách nhiệm, khả năng thay đổi và phụ thuộc rõ ràng. Interface có ích ở ranh giới cần thay thế hoặc nhiều triển khai; tạo hàng loạt interface không tự làm kiến trúc tốt.']],
    takeaways: ['Invariant phải được giữ ở mọi lối thay đổi trạng thái.', 'Entity và value object có cách xác định tương đương khác nhau.', 'Làm tròn là quyết định nghiệp vụ có điều kiện áp dụng.']
  },
  FB03: {
    title: 'Collections, thuật toán và tư duy xử lý dữ liệu',
    outcome: 'Hiểu cấu trúc dữ liệu, hợp đồng equals/hashCode, độ phức tạp và giới hạn của Streams.',
    mechanism: [
      ['Vì sao HashMap thường tra cứu nhanh?', 'HashMap dùng mã băm để chọn vùng chứa rồi kiểm tra key tương đương. Hai key khác nhau có thể cùng hash; vì vậy hash không phải danh tính duy nhất. equals bằng nhau thì phải có hashCode bằng nhau; chiều ngược lại không đúng. Sửa thuộc tính tham gia hash của key sau khi lưu có thể làm tra cứu thất bại. Hiệu năng kỳ vọng O(1) còn phụ thuộc phân bố hash, tải và kích thước cấu trúc.'],
      ['Streams mô tả phép biến đổi, không phải cơ chế transaction', 'Các intermediate operation như filter/map thường chỉ được thực thi khi có terminal operation. Stream không tự loại bỏ chi phí thuật toán hoặc cấp phát bộ nhớ. Parallel stream chia công việc nhưng làm thứ tự và side effect khó kiểm soát hơn; dùng cho gọi DB hoặc chuyển tiền có thể tạo tranh chấp và lỗi khó phục hồi. Với dữ liệu lớn, điều quyết định là lượng dữ liệu giữ trong RAM, cách chia phần và khả năng tiếp tục từ điểm dừng.']
    ],
    compare: [['List, Set và Map', 'List theo vị trí/thứ tự; Set theo tính duy nhất; Map theo key-value.', 'Dùng cấu trúc theo câu hỏi nghiệp vụ cần trả lời.'], ['HashMap và TreeMap', 'HashMap tra cứu kỳ vọng nhanh; TreeMap giữ thứ tự theo comparator với chi phí cây.', 'Đối soát cần thứ tự có thể chấp nhận thêm chi phí sắp xếp.'], ['Stream và vòng lặp', 'Khác cách diễn đạt; độ phức tạp vẫn do phép toán bên trong.', 'Stream ngắn hơn không mặc nhiên nhanh hơn hoặc an toàn hơn.']],
    oral: [['Có thể dùng hashCode làm khóa giao dịch duy nhất không?', 'Không. Hash có thể va chạm. Khóa nghiệp vụ cần định nghĩa phạm vi và constraint; hashCode phục vụ cấu trúc dữ liệu trong JVM.'], ['Khi nào không nên nạp toàn bộ dữ liệu vào Map?', 'Khi số bản ghi và kích thước object vượt ngân sách RAM hoặc gây GC lớn. Khi đó cân nhắc streaming, phân bucket, sort-merge hoặc xử lý gần nguồn dữ liệu.']],
    takeaways: ['Khóa collection cần hợp đồng tương đương ổn định.', 'Tính cả thời gian lẫn bộ nhớ của thuật toán.', 'Streams không thay tính nhất quán và quản lý side effect.']
  },
  FB04: {
    title: 'JVM và Java Memory Model: bộ nhớ, đa luồng và đồng bộ',
    outcome: 'Giải thích visibility, atomicity, happens-before và giới hạn tài nguyên khi chạy đồng thời.',
    mechanism: [
      ['Happens-before là quan hệ bảo đảm khả năng quan sát', 'Java Memory Model định nghĩa khi nào thay đổi của một thread được thread khác nhìn thấy. Happens-before là quan hệ thứ tự và visibility, không đơn thuần là thứ tự thời gian trên đồng hồ. Monitor unlock/lock phù hợp và volatile write/read là những cơ chế tạo quan hệ này. Nếu không có đồng bộ đúng, chương trình có thể quan sát dữ liệu cũ hoặc thứ tự khác với trực giác từ mã nguồn.'],
      ['Atomicity, liveness và contention là ba câu hỏi khác nhau', 'Atomicity hỏi một thao tác có bị xen giữa thành trạng thái không hợp lệ không. Liveness hỏi công việc có tiếp tục được không, liên quan deadlock, starvation và livelock. Contention là mức tranh chấp cùng tài nguyên. Một giải pháp khóa có thể bảo đảm đúng nhưng chờ lâu; một vòng CAS có thể ít khóa nhưng retry nhiều. Thread pool cần ngân sách queue, concurrency và rejection để giới hạn lượng công việc tồn đọng.']
    ],
    compare: [['volatile và lock', 'volatile hỗ trợ visibility/thứ tự theo JMM; lock có thể bảo vệ vùng thao tác nhiều bước.', 'Kiểm tra rồi trừ số dư cần bảo vệ toàn bộ bất biến.'], ['Concurrency và parallelism', 'Concurrency quản lý nhiều việc đang tiến triển; parallelism thực thi đồng thời trên nhiều tài nguyên.', 'Nhiều thread không đồng nghĩa nhiều CPU hữu ích hơn.'], ['Heap và process memory', 'Heap là một phần; process còn stack, metaspace và native memory.', 'Giới hạn container phải tính tổng ngân sách bộ nhớ.']],
    oral: [['Tại sao tăng số thread có thể làm hệ thống chậm?', 'Nó có thể tăng context switching, queue, connection wait và lock contention. Tác vụ chờ tài nguyên hữu hạn không được giải quyết bằng tăng bên chờ vô hạn.'], ['GC xử lý được memory leak không?', 'GC thu hồi object không còn reachable. Nếu ứng dụng vẫn giữ tham chiếu ngoài ý muốn, object còn reachable và không được thu hồi.']],
    takeaways: ['Visibility không thay atomicity.', 'Tính đúng, khả năng tiến triển và hiệu năng cần được đánh giá riêng.', 'Khóa JVM không bảo vệ nhiều instance truy cập cùng database.']
  },
  FB05: {
    title: 'Spring Framework và Spring Boot: IoC, DI, bean và proxy',
    outcome: 'Hiểu container tạo và liên kết object ra sao, auto-configuration hoạt động theo điều kiện và AOP can thiệp ở đâu.',
    mechanism: [
      ['Vòng đời bean ở mức khái niệm', 'Container đọc định nghĩa bean, tạo instance, giải quyết dependency rồi chạy các bước khởi tạo và xử lý mở rộng. BeanPostProcessor có thể can thiệp trước/sau khởi tạo và trả về proxy thay vì object ban đầu. Khi container đóng, các bean đủ điều kiện nhận callback hủy. Vì vậy object do new bên ngoài tạo không tự có lifecycle, injection hoặc advice chỉ vì class mang annotation.'],
      ['Proxy là ranh giới của nhiều annotation', 'Trong mô hình proxy thông thường, bên gọi giữ tham chiếu proxy; proxy thực thi advice rồi mới ủy quyền tới target. Lời gọi target gọi nội bộ method của chính nó không đi lại qua proxy. Đây là nền tảng để hiểu self-invocation của transaction, async hoặc caching khi dùng proxy. Scope singleton chỉ quy định vòng đời instance trong container, không tự bảo vệ field mutable trước nhiều request.']
    ],
    compare: [['IoC và DI', 'IoC là đảo quyền điều khiển việc tạo/liên kết; DI là cách cung cấp dependency từ bên ngoài.', 'Use case có thể phụ thuộc abstraction thay vì tự tạo client đối tác.'], ['Spring và Spring Boot', 'Framework cung cấp nền tảng; Boot tổ chức cấu hình và khởi chạy thuận tiện hơn.', 'Boot giảm cấu hình lặp nhưng không quyết định nghiệp vụ.'], ['Singleton và stateless', 'Singleton là scope; stateless là đặc điểm thiết kế.', 'Một singleton vẫn có thể chứa trạng thái không an toàn nếu lưu dữ liệu request vào field.']],
    oral: [['Auto-configuration có ghi đè mọi bean tự viết không?', 'Không. Nó được kích hoạt theo điều kiện, nhiều cấu hình lùi lại khi đã có bean phù hợp. Cần xem condition report và cấu hình cụ thể thay vì coi Boot là hộp đen.'], ['Vì sao constructor injection được ưu tiên?', 'Nó làm dependency bắt buộc hiển thị rõ, hỗ trợ field final và cho phép tạo đối tượng trong test mà không cần container.']],
    takeaways: ['Hiểu container trước khi ghi nhớ annotation.', 'Nhiều hành vi AOP phụ thuộc đường gọi đi qua proxy.', 'Scope bean không tự bảo đảm an toàn đa luồng.']
  },
  FB06: {
    title: 'REST và hợp đồng API: tài nguyên, trạng thái và lỗi',
    outcome: 'Hiểu semantics của HTTP, validation, authorization, idempotency và hợp đồng lỗi.',
    mechanism: [
      ['Tài nguyên và hành động có hiệu ứng', 'REST sử dụng tài nguyên được định danh và phương thức HTTP có ngữ nghĩa thống nhất. GET được thiết kế để đọc mà không yêu cầu thay đổi trạng thái nghiệp vụ. Idempotent nghĩa nhiều yêu cầu tương đương có hiệu ứng dự định như một yêu cầu, không bắt buộc byte response giống nhau. POST không mặc nhiên idempotent nhưng API có thể xây cơ chế key. Một giao dịch tài chính cũng là tài nguyên để tra trạng thái sau khi response bị mất.'],
      ['Biên hệ thống cần hợp đồng ổn định', 'DTO tách cấu trúc truyền tải khỏi entity và domain. Validation hình dạng phải diễn ra trước xử lý sâu, nhưng bất biến miền và quyền vẫn cần kiểm tra trong use case. Mã lỗi ổn định giúp client xử lý mà không parse câu mô tả. Versioning, thời hạn giữ key, timeout, pagination và ý nghĩa trạng thái PENDING là phần của hợp đồng, không phải chi tiết frontend tự suy đoán.']
    ],
    compare: [['401 và 403', '401 liên quan xác thực thiếu/không hợp lệ; 403 là từ chối quyền theo chính sách.', 'Token có chữ ký đúng vẫn có thể bị từ chối truy cập một tài khoản.'], ['201 và 202', '201 báo tài nguyên đã tạo; 202 báo đã nhận xử lý, chưa khẳng định hoàn tất.', 'Không hiển thị tiền đã đến chỉ từ trạng thái tiếp nhận.'], ['Validation và invariant', 'Validation kiểm tra dữ liệu đầu vào; invariant phải đúng trong mọi chuyển trạng thái hợp lệ.', 'Job nội bộ và consumer cũng cần bảo vệ quy tắc dù không qua HTTP.']],
    oral: [['Vì sao không trả 200 cho mọi lỗi nghiệp vụ?', 'Nó làm ngữ nghĩa HTTP, quan sát lỗi và xử lý client khó nhất quán. Nên chốt status và mã lỗi theo hợp đồng thay vì buộc mọi bên diễn giải một chuỗi text.'], ['DTO có phải là domain object không?', 'Không nhất thiết. DTO mô tả biên trao đổi dữ liệu; domain object thể hiện khái niệm và quy tắc nghiệp vụ. Một request hợp lệ cú pháp chưa đủ để tạo thay đổi nghiệp vụ hợp lệ.']],
    takeaways: ['HTTP status và trạng thái giao dịch giải quyết hai tầng khác nhau.', 'Idempotency là hợp đồng về hiệu ứng.', 'Lỗi, retry và tra cứu kết quả cần được thiết kế từ đầu.']
  },
  FB07: {
    title: 'Database và ORM: mô hình dữ liệu, JPA và truy vấn',
    outcome: 'Hiểu database constraints, persistence context, dirty checking, flush, lazy loading và chiến lược truy vấn.',
    mechanism: [
      ['ORM quản lý object trong một ngữ cảnh', 'Persistence context giữ các entity đang được quản lý và hỗ trợ nhận diện cùng một entity theo khóa. Dirty checking so thay đổi trạng thái để tạo thao tác ghi khi flush. Flush có thể xảy ra trước commit hoặc trước một số query tùy chế độ; nó không tự làm transaction thành công. Entity detached không còn được theo dõi như managed entity. Hiểu vòng đời này giúp tránh kỳ vọng một thay đổi trong object bất kỳ sẽ tự được lưu.'],
      ['Tải dữ liệu là quyết định thiết kế', 'LAZY trì hoãn tải quan hệ, không bảo đảm ít query. EAGER yêu cầu quan hệ được nạp, không bảo đảm mọi thứ trong một join. N+1 xuất phát từ mẫu truy cập dữ liệu lặp qua các quan hệ. Projection, fetch join, entity graph và truy vấn theo hai bước có đánh đổi về số query, lượng dữ liệu và phân trang. Quan sát SQL thực tế quan trọng hơn suy luận chỉ từ annotation.']
    ],
    compare: [['Managed và detached', 'Managed được context theo dõi; detached nằm ngoài context quản lý đó.', 'Chỉnh detached object không đồng nghĩa DB được cập nhật.'], ['Flush và commit', 'Flush gửi thay đổi SQL; commit kết thúc transaction thành công.', 'Constraint có thể lỗi lúc flush hoặc commit tùy loại và cấu hình.'], ['Constraint và index', 'Constraint bảo vệ tính hợp lệ; index hỗ trợ truy cập và một số ràng buộc.', 'Thêm index không thay được quy tắc số tiền hoặc tham chiếu hợp lệ.']],
    oral: [['Tại sao không trả entity thẳng ra API?', 'Nó làm hợp đồng API phụ thuộc mapping, dễ lộ field nội bộ và kích hoạt tải lazy ngoài dự kiến. DTO cho phép kiểm soát dữ liệu và cách truy vấn.'], ['Lazy có tránh được N+1 không?', 'Không. Khi lần lượt truy cập quan hệ lazy của từng entity, ứng dụng vẫn có thể phát sinh một query cho mỗi phần tử.']],
    takeaways: ['Phân biệt vòng đời entity với transaction.', 'Chọn fetch strategy theo access pattern.', 'DB constraint bảo vệ nhiều đường ghi dữ liệu.']
  },
  FB08: {
    title: 'ACID, Spring Transaction và nguyên lý sổ kép',
    outcome: 'Giải thích atomicity, isolation, durability, propagation và cân bằng chứng từ trong một database.',
    mechanism: [
      ['Bốn thuộc tính ACID không đồng nghĩa nhau', 'Atomicity giữ toàn bộ transaction cùng thành công hoặc cùng hủy. Consistency nói transaction hợp lệ đưa hệ thống giữa các trạng thái thỏa invariant; database không tự biết mọi quy tắc nghiệp vụ. Isolation quy định ảnh hưởng của các transaction đồng thời; mức mạnh hơn có thể thêm chờ hoặc lỗi cần retry. Durability liên quan khả năng giữ dữ liệu đã commit theo cấu hình lưu trữ và mô hình lỗi được hỗ trợ. ACID không tự bao phủ HTTP hoặc nhiều datastore.'],
      ['Propagation và ranh giới công việc', 'REQUIRED thường tham gia transaction hiện có hoặc tạo mới nếu chưa có. REQUIRES_NEW tạm ngưng ngữ cảnh transaction ngoài và tạo transaction độc lập; nó có thể cần thêm connection và commit riêng dù bên ngoài rollback. readOnly chủ yếu là thông tin/tối ưu theo transaction manager và database, không phải quy tắc bảo mật cấm mọi ghi ở mọi môi trường. Chọn ranh giới theo tính nguyên tử nghiệp vụ, không theo số method trong service.']
    ],
    compare: [['Atomicity và isolation', 'Atomicity xử lý thành công từng phần; isolation xử lý tương tác đồng thời.', 'Một transaction nguyên tử vẫn có thể mắc lỗi nghiệp vụ do tranh chấp nếu giao thức chưa đủ.'], ['Số dư và sổ cái', 'Số dư phản ánh trạng thái; postings lưu lịch sử dịch chuyển.', 'Cần giữ nhất quán và có đường đối soát giữa hai biểu diễn.'], ['Local transaction và distributed workflow', 'Local bao phủ tài nguyên do transaction manager phối hợp; workflow phân tán có nhiều ranh giới commit.', 'Không đặt annotation rồi giả định HTTP đối tác cùng rollback.']],
    oral: [['@Transactional có tự bảo vệ số dư trước mọi race không?', 'Không. Nó tạo ranh giới giao dịch theo cấu hình; vẫn cần isolation, khóa hoặc cập nhật có điều kiện phù hợp với bất biến.'], ['Vì sao chứng từ cần tổng Nợ bằng tổng Có?', 'Đó là nguyên tắc cân bằng của sổ kép theo cùng đơn vị tiền, giúp kiểm tra nguồn và đích của giá trị. Nó không tự chứng minh tài khoản nhận hoặc amount là đúng nghiệp vụ.']],
    takeaways: ['ACID là nhiều bảo đảm khác nhau với phạm vi cụ thể.', 'Propagation thay đổi ranh giới commit và nhu cầu tài nguyên.', 'Sổ kép giúp kiểm tra cân bằng nhưng vẫn cần authorization và validation.']
  }
};

Object.assign(window.FINANCE_THEORY, {
  FB09: {
    title: 'Isolation, locking, deadlock và idempotency',
    outcome: 'Phân biệt lỗi tranh chấp dữ liệu với delivery lặp và chọn cơ chế bảo vệ đúng phạm vi.',
    mechanism: [
      ['Snapshot không thay khóa ghi', 'MVCC cho phép truy cập các phiên bản dữ liệu theo quy tắc của isolation level. Việc một SELECT nhìn thấy trạng thái hợp lệ không bảo đảm trạng thái đó còn đúng khi ghi. Lost update, non-repeatable read và write skew là các hiện tượng khác nhau. Không dùng một mô tả chung “có transaction nên an toàn” cho mọi chuỗi đọc-kiểm tra-ghi. Cần xác định invariant nằm trên một dòng hay nhiều dòng và kiểm tra các interleaving có thể xảy ra.'],
      ['Idempotency là định nghĩa về ý định và hiệu ứng', 'Khóa DB điều phối truy cập nhưng không nhận diện hai request có phải cùng ý định. Idempotency key cần phạm vi, định danh payload chuẩn hóa, trạng thái và thời hạn lưu. Bên thắng claim key phải lưu kết quả cùng hiệu ứng nghiệp vụ ở ranh giới nguyên tử phù hợp. Nếu kết quả đã commit nhưng response mất, request lặp đọc lại kết quả. Khi có tác động bên ngoài, phải xác định đối tác có hỗ trợ cùng key và kết quả tra cứu hay không.']
    ],
    compare: [['Optimistic và pessimistic', 'Optimistic phát hiện xung đột qua version; pessimistic giữ khóa để điều phối.', 'Lựa chọn phụ thuộc contention, chi phí retry và thời gian giữ tài nguyên.'], ['Deadlock và chờ khóa', 'Chờ có thể kết thúc khi bên giữ nhả khóa; deadlock tạo vòng phụ thuộc không tự tiến.', 'Thứ tự khóa thống nhất giảm một lớp deadlock nhưng không loại mọi nguyên nhân.'], ['Locking và idempotency', 'Locking bảo vệ truy cập đồng thời; idempotency bảo vệ hiệu ứng lặp của cùng ý định.', 'Chuyển tiền thường cần cả hai.']],
    oral: [['Tại sao optimistic locking cần retry toàn use case?', 'Vì quyết định nghiệp vụ được tính trên dữ liệu cũ. Cần transaction mới, đọc lại và kiểm tra lại điều kiện thay vì chỉ gửi lại một UPDATE với thông tin đã hết hiệu lực.'], ['Serializable có nghĩa không thể có lỗi?', 'Không. Database có thể từ chối transaction để giữ lịch thực thi tương đương tuần tự. Ứng dụng phải xử lý lỗi serialization và retry phù hợp.']],
    takeaways: ['Xác định invariant trước khi chọn khóa.', 'Retry cần dữ liệu và ranh giới transaction mới khi thích hợp.', 'Cùng request và cùng ý định nghiệp vụ không luôn là một khái niệm.']
  },
  FB10: {
    title: 'Bảo mật Spring: danh tính, quyền và trust boundary',
    outcome: 'Hiểu authentication, authorization, JWT, ownership, CSRF và CORS trong API tài chính.',
    mechanism: [
      ['Chuỗi xác thực không kết thúc ở việc giải mã token', 'Bearer token là thông tin chứng thực mà người có thể xuất trình token có thể sử dụng theo chính sách. Resource Server phải xác minh token với thuật toán và khóa được tin cậy, cùng issuer, thời hạn và audience dự kiến. Đọc được JSON của JWT không phải đã xác thực. Sau bước xác thực, subject và authorities được đưa vào ngữ cảnh bảo mật để các lớp phía sau kiểm tra quyền.'],
      ['Quyền chức năng và quyền trên tài nguyên', 'Role/scope cho phép một loại hành động nhưng chưa chứng minh người dùng có quyền với account cụ thể. Ownership, ủy quyền doanh nghiệp, hạn mức, trạng thái phong tỏa và yêu cầu phê duyệt có thể cùng tham gia quyết định. Trust boundary xác định dữ liệu nào đã được kiểm chứng và ai được phép tạo nó. API nội bộ cũng có ranh giới tin cậy, đặc biệt khi nhiều service hoặc đối tác cùng tham gia.']
    ],
    compare: [['Authentication và authorization', 'Một bên xác định ai; một bên quyết định được làm gì trên tài nguyên nào.', 'Đăng nhập đúng chưa đủ quyền chuyển tiền từ account bất kỳ.'], ['JWS và mã hóa', 'Chữ ký bảo vệ tính toàn vẹn/xác thực theo mô hình khóa; mã hóa bảo vệ bí mật nội dung.', 'Không đặt dữ liệu nhạy cảm vào JWT chỉ vì token được ký.'], ['CSRF và CORS', 'CSRF liên quan việc trình duyệt gửi quyền xác thực tự động; CORS điều khiển đọc response khác origin.', 'Cấu hình CORS không thay xác thực hay phân quyền.']],
    oral: [['Vì sao xác minh chữ ký JWT chưa đủ?', 'Cần kiểm tra token dành cho hệ thống nào, ai phát hành, thời hạn và chính sách claim; sau đó còn quyền thao tác tài nguyên và điều kiện nghiệp vụ.'], ['Có nên tắt CSRF cho mọi REST API?', 'Không theo tên gọi REST. Cần xem cách truyền credential: cookie/session tự động được gửi khác với API Bearer stateless. Quyết định dựa trên mô hình xác thực và đường tấn công.']],
    takeaways: ['Token hợp lệ và giao dịch được phép là hai bước.', 'Dữ liệu client tự khai không trở thành danh tính đáng tin.', 'Bảo mật cần nhìn xuyên qua nhiều lớp và ranh giới.']
  },
  FB11: {
    title: 'Cache và Redis: nhất quán, độ mới và giới hạn tải',
    outcome: 'Hiểu cache-aside, invalidation, stampede và giới hạn atomicity của Redis.',
    mechanism: [
      ['Cache tạo thêm một bản sao cần đồng bộ', 'Khi cùng dữ liệu tồn tại ở DB và cache, ứng dụng cần chính sách độ mới và thứ tự cập nhật. Cache-aside tách đọc cache khỏi truy vấn nguồn; invalidation sau commit giảm một số lỗi nhưng vẫn có race với request đang đọc và nạp lại dữ liệu cũ. TTL là tuổi của key chứ không phải chứng minh dữ liệu khớp DB. Muốn bảo đảm mạnh hơn cần version, giao thức cập nhật hoặc chọn không cache quyết định quan trọng.'],
      ['Giảm tải bình thường phải đi cùng kiểm soát khi lỗi', 'Stampede xảy ra khi nhiều request cùng miss và kéo tải xuống nguồn. Avalanche là nhiều key cùng hết hạn hoặc cache gián đoạn lớn. Penetration thường chỉ truy vấn liên tục dữ liệu không có. TTL jitter, single-flight và negative cache giải quyết các phần khác nhau. Khi Redis mất khả dụng, fallback không giới hạn có thể làm DB sập theo, nên cần timeout, bulkhead và chính sách suy giảm dịch vụ.']
    ],
    compare: [['TTL và consistency', 'TTL quy định hết hạn key; consistency quy định quan hệ giữa các bản sao.', 'Key còn hạn vẫn có thể chứa số dư cũ.'], ['Cache và source of truth', 'Cache là bản sao phục vụ truy cập; nguồn chính thức là căn cứ cập nhật và khôi phục.', 'Không cấp phép chi tiền chỉ từ số dư cache.'], ['Lua và distributed transaction', 'Lua gộp thao tác trong Redis; không tự phối hợp commit cùng SQL.', 'Hạn mức tiền tệ bền vững cần ranh giới nhất quán rõ.']],
    oral: [['Cache hit rate cao có đủ đánh giá thành công không?', 'Không. Cần cả độ mới, tính đúng khi invalidation lỗi, tải fallback và latency. Tỷ lệ hit cao với dữ liệu sai vẫn gây lỗi nghiệp vụ.'], ['Redis lock có thay constraint DB không?', 'Không mặc nhiên. Lock có lease, lỗi mạng và failover; DB vẫn cần bảo vệ invariant phù hợp ở nơi ghi dữ liệu chính thức.']],
    takeaways: ['Cache luôn có mô hình độ mới và lỗi.', 'Chọn giải pháp theo từng kiểu cache failure.', 'Atomic một hệ thống không nghĩa atomic qua hai hệ thống.']
  },
  FB12: {
    title: 'Messaging và Kafka: ordering, delivery và hiệu ứng',
    outcome: 'Hiểu partition, consumer group, offset, outbox/inbox và phạm vi exactly-once.',
    mechanism: [
      ['Offset là vị trí đọc, không phải bằng chứng nghiệp vụ đã hoàn tất', 'Consumer đọc record rồi thực hiện công việc và cập nhật vị trí theo cơ chế được cấu hình. Nếu vị trí được xác nhận trước hiệu ứng, crash có thể làm bỏ sót công việc; nếu hiệu ứng thành công trước xác nhận, crash có thể làm công việc chạy lại. Đó là lý do delivery semantics phải được nối với transaction của nơi tạo hiệu ứng. Khả năng Kafka xử lý transaction trong phạm vi của nó không tự biến DB hoặc HTTP ngoài Kafka thành cùng transaction.'],
      ['Outbox và inbox nối các ranh giới commit', 'Outbox lưu ý định phát sự kiện cùng thay đổi nghiệp vụ. Relay/CDC chuyển ý định ra broker và có thể phát lặp. Inbox lưu việc consumer đã xử lý event trong cùng transaction với hiệu ứng DB để chống lặp ở đích đó. Nếu consumer gọi nhà cung cấp SMS hoặc thanh toán ngoài, một ranh giới mới xuất hiện và cần cơ chế riêng. Mỗi thành phần giải quyết một cửa sổ lỗi cụ thể, không phải bảo đảm toàn cục miễn phí.']
    ],
    compare: [['Partition và topic', 'Topic gồm các partition; thứ tự được xét trong phạm vi partition phù hợp.', 'Không giả định mọi sự kiện của cả hệ thống có thứ tự toàn cục.'], ['At-most-once và at-least-once', 'Một bên chấp nhận nguy cơ bỏ sót; một bên chấp nhận delivery lặp.', 'Chọn cùng chiến lược dedup và phục hồi theo tác động tiền tệ.'], ['Producer idempotence và consumer dedup', 'Một bên bảo vệ phạm vi ghi producer/broker; một bên bảo vệ hiệu ứng nghiệp vụ ở đích.', 'Bật producer idempotence chưa chống mọi cập nhật DB trùng.']],
    oral: [['Tăng consumer có luôn tăng tốc không?', 'Không. Trong một group, partition giới hạn phân công đọc đồng thời; còn tốc độ phụ thuộc DB, I/O và contention. Worker quá nhiều có thể đẩy nghẽn sang hệ thống đích.'], ['Tại sao DLT không tự giải quyết lỗi nghiệp vụ?', 'DLT cô lập message để hệ thống tiếp tục theo chính sách. Vẫn cần người/công cụ phân tích, sửa nguyên nhân, kiểm soát thứ tự và replay an toàn.']],
    takeaways: ['Delivery và hiệu ứng nghiệp vụ phải được phân tích cùng nhau.', 'Outbox vẫn có thể phát lặp.', 'Exactly-once cần nói rõ phạm vi và mô hình lỗi.']
  },
  FB13: {
    title: 'Hệ phân tán: timeout, saga, state machine và đối soát',
    outcome: 'Hiểu kết quả chưa rõ, giao dịch bù và cách trạng thái bền vững hỗ trợ phục hồi.',
    mechanism: [
      ['Không có response không đồng nghĩa không có hiệu ứng', 'Trong gọi mạng, bên nhận có thể đã xử lý rồi response bị mất, hoặc request chưa đến, hoặc xử lý vẫn đang diễn ra. Bên gọi chỉ biết hết hạn chờ của mình. Vì vậy cần phân biệt thất bại xác định và chưa rõ kết quả. Một trạng thái UNKNOWN bền vững cho phép tra cứu và đối soát về sau, thay vì biến suy đoán mạng thành hoàn tiền có hiệu ứng tài chính.'],
      ['Saga không phải rollback thời gian', 'Saga gồm các local transaction và hành động bù theo nghiệp vụ. Khi bù, những bên khác có thể đã quan sát trạng thái trung gian; một số hiệu ứng ngoài hệ thống không thể xóa như chưa từng xảy ra. State machine giới hạn các chuyển trạng thái hợp lệ và hành động kèm theo. Hold/semantic lock giúp bảo vệ ý nghĩa nghiệp vụ trong lúc chờ, còn đối soát giải quyết khoảng trống giữa các nguồn kết quả.']
    ],
    compare: [['Timeout và rejection', 'Timeout là thiếu kết quả trong hạn; rejection là kết quả từ chối đã được xác định theo hợp đồng.', 'Hai trường hợp có chính sách retry/hoàn tiền khác nhau.'], ['Rollback và compensation', 'Rollback hủy local transaction chưa hoàn tất; compensation tạo hành động mới để bù.', 'Bù tiền cần audit, reference và chống thực hiện hai lần.'], ['Callback và reconciliation', 'Callback đẩy thông báo; reconciliation chủ động đối chiếu các nguồn theo chính sách.', 'Mất callback vẫn cần đường khôi phục kết quả.']],
    oral: [['Vì sao cần state machine thay một cờ success?', 'Một cờ không biểu diễn được đang gửi, chưa rõ kết quả, từ chối, thành công và bù trừ. State machine thể hiện chuyển đổi hợp lệ, trách nhiệm và hành động phục hồi.'], ['Retry cần những điều kiện nào?', 'Cần phân loại lỗi, giới hạn số lần/thời gian, backoff và jitter phù hợp, cùng bảo vệ idempotency. Retry một thao tác có thể đã thành công mà thiếu chống trùng có thể tạo hiệu ứng thêm.']],
    takeaways: ['Timeout là sự thiếu thông tin.', 'Bù trừ là nghiệp vụ mới có điều kiện.', 'Mọi trạng thái chờ cần owner và đường giải quyết tiếp.']
  },
  FB14: {
    title: 'Lý thuyết kiểm thử: độ tin cậy, bất biến và bằng chứng',
    outcome: 'Hiểu mỗi tầng test chứng minh điều gì và cách lựa chọn kịch bản theo rủi ro tài chính.',
    mechanism: [
      ['Kiểm thử là lập luận trên quan sát có giới hạn', 'Test đặt hệ thống vào điều kiện xác định rồi so kết quả với kỳ vọng. Một test xanh không chứng minh mọi interleaving, dữ liệu và sự cố đều đúng. Unit test cô lập quy tắc; integration test xem tương tác thật như constraint và isolation; end-to-end nhìn xuyên các thành phần nhưng chậm và khó khoanh vùng hơn. Chọn tầng theo rủi ro muốn kiểm chứng thay vì một tỷ lệ cứng áp dụng cho mọi dự án.'],
      ['Bất biến tốt hơn kiểm tra bề mặt', 'Trong chuyển nội bộ không phí, tổng tiền không đổi là invariant; một ý định chỉ tạo một journal là invariant khác. Response thành công không thay kiểm tra dữ liệu đã commit. Với concurrency, phải biết giao dịch có thực sự chồng lấn và seed đã nhìn thấy chưa. Failure injection tập trung vào điểm có thể commit một phần hoặc mất phản hồi, từ đó xác định kết quả phải rollback, retry an toàn hay chuyển đối soát.']
    ],
    compare: [['Coverage và correctness', 'Coverage cho biết mã đã chạy qua; correctness phụ thuộc kỳ vọng và kịch bản.', 'Nhiều dòng được chạy vẫn có thể thiếu assertion về tiền.'], ['Mock và thành phần thật', 'Mock kiểm soát dependency theo giả lập; thành phần thật có semantics riêng.', 'Không dùng mock để kết luận về row lock của PostgreSQL.'], ['Happy path và failure path', 'Một bên xử lý điều kiện thuận lợi; một bên kiểm tra lỗi, trùng và phục hồi.', 'Hệ tài chính cần hiểu chuyện gì xảy ra khi kết quả chưa rõ.']],
    oral: [['Tại sao không chỉ viết end-to-end test?', 'Nó tốn thời gian, phụ thuộc nhiều thành phần và khó chẩn đoán. Quy tắc nhỏ nên được kiểm tra gần nơi định nghĩa; các ranh giới quan trọng cần test tích hợp và một số luồng xuyên hệ thống.'], ['Bất biến có thay mọi test chi tiết không?', 'Không. Invariant tổng tiền có thể vẫn đúng khi chuyển nhầm người. Cần kết hợp tính cân bằng với ownership, amount, trạng thái và hợp đồng API.']],
    takeaways: ['Nêu rõ rủi ro mỗi test muốn kiểm chứng.', 'Không đồng nhất coverage với an toàn nghiệp vụ.', 'Tổng tiền đúng chưa chứng minh giao dịch đúng người.']
  },
  FB15: {
    title: 'Hiệu năng và vận hành: latency, capacity và observability',
    outcome: 'Phân biệt triệu chứng và nút thắt, hiểu tail latency, ngân sách tài nguyên và chính sách health.',
    mechanism: [
      ['Latency không chỉ là thời gian CPU', 'Độ trễ đầu cuối gồm thực thi và thời gian chờ queue, connection, lock hoặc đối tác. Khi tài nguyên gần bão hòa, thời gian chờ có thể tăng mạnh dù mỗi thao tác riêng chưa chậm nhiều. Throughput, concurrency và latency có quan hệ nhưng chỉ suy luận trong điều kiện workload và trạng thái hệ thống rõ. Pool lớn hơn có thể tăng tranh chấp thay vì tăng năng lực phục vụ.'],
      ['Observability hỗ trợ điều tra, không chỉ hiển thị dashboard', 'Metrics tổng hợp phát hiện xu hướng và mức độ; tracing nối các bước của một request; logs giải thích sự kiện cụ thể. Cardinality cao trong metric labels làm tăng chuỗi dữ liệu và chi phí. Phân vị p99 giúp nhìn tail nhưng cần đủ mẫu, cửa sổ và cách tổng hợp phù hợp. Readiness, liveness và graceful shutdown giải quyết những giai đoạn vòng đời khác nhau, không phải cùng một health check.']
    ],
    compare: [['Throughput và latency', 'Throughput là số công việc xử lý theo thời gian; latency là thời gian của một công việc.', 'Tăng throughput nhưng p99 và lỗi xấu đi có thể không đạt mục tiêu.'], ['SLI, SLO và SLA', 'SLI là chỉ số đo; SLO là mục tiêu; SLA là cam kết với điều khoản cụ thể.', 'Không biến một con số mong muốn thành kết quả đã đạt.'], ['Readiness và liveness', 'Readiness hỏi có nên nhận traffic; liveness hỏi có cần restart tiến trình.', 'Đối tác chậm không nên gây restart hàng loạt nếu restart không sửa được nguyên nhân.']],
    oral: [['CPU thấp có chứng minh ứng dụng còn nhiều công suất không?', 'Không. Ứng dụng có thể đang chờ DB, lock hoặc mạng. Phải nhìn cả queue, pool wait, latency từng bước và lỗi để xác định nút thắt.'], ['Vì sao không đưa transactionId vào nhãn Prometheus?', 'Mỗi giá trị mới có thể tạo thêm time series, làm cardinality tăng rất lớn. ID truy vết phù hợp hơn trong logs/traces đã kiểm soát dữ liệu nhạy cảm.']],
    takeaways: ['Đo workload và cả chất lượng đáp ứng.', 'Tối ưu nút thắt được xác định bằng bằng chứng.', 'Quản lý tài nguyên và lỗi khi quá tải là phần của thiết kế.']
  },
  FB16: {
    title: 'Tổng hợp kiến trúc và cách lập luận ở mức senior',
    outcome: 'Kết nối invariant, transaction, security và recovery; giải thích phương án cùng điều kiện và đánh đổi.',
    mechanism: [
      ['Đi từ yêu cầu đến ranh giới nhất quán', 'Bắt đầu bằng ai được làm gì, tiền được biểu diễn thế nào, điều gì phải đúng và trạng thái nào được quan sát. Tiếp theo xác định dữ liệu nằm ở đâu và thao tác nào có thể cùng commit. Mỗi khi vượt ranh giới DB/broker/đối tác, phải trả lời chuyện gì xảy ra nếu chỉ một phía thành công. Công nghệ được chọn sau khi phạm vi bảo đảm và yêu cầu vận hành đã rõ.'],
      ['Một quyết định tốt có điều kiện thay đổi', 'Modular monolith có thể đơn giản hóa transaction và vận hành ban đầu. Microservices hỗ trợ ranh giới sở hữu và triển khai độc lập nhưng thêm giao tiếp mạng, quan sát và consistency. Optimistic/pessimistic, cache/no-cache, sync/async đều có chi phí. Lập luận senior nêu được điều kiện chọn, bằng chứng kiểm chứng và dấu hiệu khiến cần đổi phương án, thay vì gắn một pattern cho mọi bài toán.']
    ],
    compare: [['Monolith và microservices', 'Khác ranh giới triển khai, sở hữu và giao tiếp; không trực tiếp quyết định chất lượng code.', 'Tách service làm transaction và recovery qua nhiều hệ thống phức tạp hơn.'], ['Consistency và availability khi phân vùng', 'Khi có network partition, cần chốt hành vi theo thao tác và bảo đảm của hệ thống.', 'Không dùng CAP như khẩu hiệu chọn tùy ý hai chữ cho mọi tình huống.'], ['Mục tiêu và bằng chứng', 'Mục tiêu định hướng; bằng chứng mô tả điều đã được kiểm chứng trong điều kiện cụ thể.', 'Phân biệt kiến trúc dự kiến với khả năng đã vận hành.']],
    oral: [['Mở đầu một câu system design tài chính như thế nào?', 'Chốt use case, invariant, currency, quyền, trạng thái và mục tiêu tải/độ trễ; sau đó mới thiết kế API, dữ liệu và ranh giới transaction.'], ['Một câu trả lời senior nên có cấu trúc gì?', 'Định nghĩa vấn đề, nêu cơ chế, điều kiện áp dụng, đánh đổi, lỗi có thể xảy ra và cách kiểm chứng/khôi phục. Nếu chưa có dữ liệu, nói rõ giả định và điều cần đo.']],
    takeaways: ['Bất biến và ranh giới commit dẫn dắt kiến trúc.', 'Pattern là công cụ có điều kiện, không phải đáp án mặc định.', 'Lý giải được giới hạn quan trọng như lý giải được lợi ích.']
  }
});
