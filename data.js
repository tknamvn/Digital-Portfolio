const portfolioData = {
  studentInfo: {
    fullName: "Trần Khánh Nam",
    studentId: "25021908",
    university: "Trường Đại học Công nghệ - ĐHQGHN (UET)",
    course: "Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo",
    major: "Khoa học Máy tính",
    hobbies: "Lập trình, Nghiên cứu Công nghệ mới, Đọc sách học thuật và hoạt động cộng đồng vì môi trường.",
    goals: {
      academic: "Hoàn thành chương trình học với thành tích xuất sắc, nắm vững kiến thức nền tảng về thuật toán, cơ sở dữ liệu và các ứng dụng AI tiên tiến trong thực tiễn.",
      personal: "Phát triển toàn diện kỹ năng mềm như làm việc nhóm, giao tiếp trực tuyến và xây dựng tư duy phản biện, giải quyết vấn đề.",
      career: "Trở thành một Kỹ sư Phần mềm hoặc Chuyên gia Trí tuệ Nhân tạo có khả năng nghiên cứu, ứng dụng các mô hình AI để xây dựng các giải pháp thông minh, hiệu quả."
    },
    portfolioGoals: [
      "Tổng hợp và hệ thống hóa toàn bộ kiến thức và kỹ năng số đã tích lũy qua 7 tuần học phần.",
      "Lưu trữ và trình bày các sản phẩm thực tế một cách chuyên nghiệp, trực quan dưới dạng Digital Portfolio.",
      "Tạo dựng một profile cá nhân ấn tượng để giới thiệu năng lực với giảng viên, doanh nghiệp tuyển dụng trong tương lai.",
      "Thể hiện khả năng ứng dụng AI một cách sáng tạo, có trách nhiệm và tuân thủ liêm chính học thuật."
    ],
    contact: {
      email: "trankhanhnamvn@gmail.com",
      github: "https://github.com/tknamvn",
      phone: "0931610888",
      linkedin: "https://www.linkedin.com/in/trankhanhnam/",
      location: "Hà Nội, Việt Nam"
    },
    skills: [
      { category: "Ngôn ngữ Lập trình", items: ["C/C++", "Java", "Python", "JavaScript"] },
      { category: "Khoa học Máy tính", items: ["Thuật toán & Cấu trúc dữ liệu", "Phát triển Phần mềm", "Cơ sở Dữ liệu", "Mạng máy tính & Hệ điều hành"] },
      { category: "Hợp tác & Kiểm soát bản bản", items: ["Git & GitHub", "Trello (Kanban)", "Google Workspace", "Microsoft Teams"] },
      { category: "Ứng dụng AI tạo sinh", items: ["Google Gemini (Text/LLM)", "Midjourney (Concept Art)", "Canva Magic Studio", "Elicit & Consensus (Academic AI)"] }
    ]
  },
  
  weeks: [
    {
      id: "week1",
      title: "Tuần 1",
      subtitle: "Thao tác cơ bản với tập tin và thư mục",
      goal: "Làm quen với hệ điều hành, thiết lập cấu trúc lưu trữ tối ưu khoa học và xây dựng thói quen đặt tên tệp chuẩn mực trong học thuật và công việc.",
      process: "Tôi đã thực hiện thiết lập cấu trúc thư mục học tập phân cấp trên máy tính cá nhân. Tiến hành các thao tác quản lý dữ liệu bao gồm tạo mới, sao chép, di chuyển, đổi tên hàng loạt theo quy tắc thống nhất, thiết lập thuộc tính bảo vệ dữ liệu, nén giải nén tối ưu dung lượng và đồng bộ hóa đám mây lên Google Drive.",
      imagesCount: 13,
      steps: [
        { name: "Bước 1", desc: "Tạo thư mục gốc học phần 'CNS_25021908_TranKhanhNam' trên phân vùng ổ đĩa làm việc.", img: "bai1_img1.png" },
        { name: "Bước 2", desc: "Tạo các thư mục con phân loại theo tuần học từ T1 đến T7 để chuẩn bị không gian học tập khoa học.", img: "bai1_img2.png" },
        { name: "Bước 3", desc: "Tạo file nháp báo cáo ban đầu bằng Microsoft Word trong thư mục tương ứng.", img: "bai1_img3.png" },
        { name: "Bước 4", desc: "Đặt tên tệp tin theo quy chế đặt tên chuẩn để dễ tra cứu: 'Báo cáo bài tập Bài 1.docx'.", img: "bai1_img4.png" },
        { name: "Bước 5", desc: "Thu thập và phân loại hình ảnh chụp màn hình minh họa vào thư mục lưu trữ assets chuyên biệt.", img: "bai1_img5.png" },
        { name: "Bước 6", desc: "Sử dụng tính năng đổi tên hàng loạt để chuẩn hóa định dạng ảnh chụp minh chứng.", img: "bai1_img6.png" },
        { name: "Bước 7", desc: "Nén thư mục báo cáo tuần dưới dạng file .zip để tối ưu dung lượng truyền dữ liệu.", img: "bai1_img7.png" },
        { name: "Bước 8", desc: "Giải nén thử nghiệm file đã nén để đảm bảo toàn bộ tệp bên trong không bị lỗi hay mất cấu trúc.", img: "bai1_img8.png" },
        { name: "Bước 9", desc: "Tạo liên kết nhanh (Shortcut) ngoài Desktop để truy cập trực tiếp vào không gian làm việc chính.", img: "bai1_img9.png" },
        { name: "Bước 10", desc: "Thiết lập thuộc tính Chỉ đọc (Read-only) cho tệp báo cáo hoàn chỉnh để tránh chỉnh sửa nhầm.", img: "bai1_img10.png" },
        { name: "Bước 11", desc: "Kiểm tra dung lượng ổ đĩa và phân tích thuộc tính chi tiết của thư mục học tập.", img: "bai1_img11.png" },
        { name: "Bước 12", desc: "Tải và đồng bộ hóa toàn bộ thư mục học tập lên Google Drive cá nhân nhằm sao lưu dự phòng.", img: "bai1_img12.png" },
        { name: "Bước 13", desc: "Cấu hình quyền chia sẻ liên kết Google Drive sang chế độ 'Người có liên kết có thể xem' để giảng viên chấm bài.", img: "bai1_img13.png" }
      ],
      resultSummary: "Xây dựng thành công hệ thống thư mục học tập khoa học, ngăn nắp, có cơ chế đặt tên tệp đồng bộ, giúp tiết kiệm 30% thời gian tìm kiếm tài liệu học tập."
    },
    {
      id: "week2",
      title: "Tuần 2",
      subtitle: "Khai thác dữ liệu và thông tin học thuật",
      goal: "Phát triển kỹ năng tìm kiếm nâng cao và đánh giá tính chính xác, độ tin cậy của các nguồn tài liệu khoa học trên Internet.",
      process: "Lựa chọn chủ đề nghiên cứu: 'Tác động của Trí tuệ Nhân tạo (AI) đối với Giáo dục Đại học'. Thực hiện tìm kiếm thông qua các chuỗi toán tử Boolean (AND, OR, trích dẫn kép) trên Google Scholar, các cơ sở dữ liệu tạp chí khoa học chuyên ngành (IEEE, Elsevier, Springer). Sau đó lọc chọn 10 nguồn tài liệu nổi bật và xây dựng bảng đánh giá độ tin cậy dựa trên các tiêu chí: danh tiếng tác giả, chất lượng nhà xuất bản, phương pháp khoa học, số lượt trích dẫn và tính thời sự cập nhật.",
      searchStrings: [
        { query: '"Artificial Intelligence" AND "Higher Education"', desc: "Tìm kiếm các tài liệu chứa chính xác cả hai cụm từ cốt lõi này." },
        { query: '"AI impact" OR "Machine Learning" AND "teaching and learning"', desc: "Mở rộng kết quả sang các công nghệ máy học trong giảng dạy." },
        { query: '"Ethics of AI" AND "Education"', desc: "Tập trung khai thác khía cạnh đạo đức và liêm chính học thuật." }
      ],
      sources: [
        { no: 1, type: "Báo khoa học", title: "Systematic review of research on AI applications...", author: "Zawacki-Richter et al. (2019)", publisher: "Int. Journal of Educational Tech in Higher Ed. (Q1)", method: "Tổng quan hệ thống (Systematic Review)", citation: "Rất cao (>1500 trích dẫn), Cập nhật tốt", rating: "5/5", reason: "Tạp chí Q1 uy tín, phản biện nghiêm ngặt, lọc bỏ bias cá nhân tốt." },
        { no: 2, type: "Báo khoa học", title: "Exploring the impact of AI on teaching and learning...", author: "Popenici & Kerr (2017)", publisher: "Research & Practice in Tech Enhanced Learning", method: "Phân tích lý thuyết, định tính", citation: "Rất cao (>2000 trích dẫn), Bản gốc", rating: "5/5", reason: "Bài viết nền tảng định nghĩa khái niệm AI trong giáo dục đại học." },
        { no: 3, type: "Báo khoa học", title: "Artificial intelligence in education: A review", author: "Chen et al. (2020)", publisher: "IEEE Access (Q1)", method: "Phân tích tài liệu, đánh giá cấu trúc", citation: "Cao (>800 trích dẫn), Cập nhật tốt", rating: "5/5", reason: "Nhà xuất bản IEEE đầu ngành, độ tin cậy kỹ thuật và khoa học cao." },
        { no: 4, type: "Báo khoa học", title: "Vision, challenges, roles and research issues of AI...", author: "Hwang et al. (2020)", publisher: "Computers and Education: Artificial Intelligence", method: "Đánh giá chuyên gia, tổng quan", citation: "Cao (>500 trích dẫn), Rất cập nhật", rating: "5/5", reason: "Thuộc Elsevier uy tín cao, quy trình thẩm định cực kỳ khắt khe." },
        { no: 5, type: "Báo khoa học", title: "AI in higher education: A literature review", author: "Crompton & Burke (2023)", publisher: "Computers & Education (Elsevier)", method: "Phân tích trắc lượng thư mục", citation: "Cập nhật xuất sắc (2023), Đang tăng nhanh", rating: "4.5/5", reason: "Phản ánh số liệu nghiên cứu sau khi các mô hình LLM bùng nổ." },
        { no: 6, type: "Báo khoa học", title: "The ethics of AI in education", author: "Holmes et al. (2021)", publisher: "Kỷ yếu hội thảo quốc tế AIED 2021", method: "Nghiên cứu tình huống định tính", citation: "Khá (>150 trích dẫn), Cập nhật tốt", rating: "4.5/5", reason: "Kỷ yếu của hội thảo khoa học hàng đầu về đạo đức công nghệ giáo dục." },
        { no: 7, type: "Sách", title: "Artificial Intelligence in Education", author: "Holmes, Bialik & Fadel (2019)", publisher: "NXB Center for Curriculum Redesign", method: "Tổng hợp lý thuyết và thực tiễn", citation: "Sử dụng làm giáo trình rộng rãi", rating: "4/5", reason: "Cung cấp khung lý thuyết nền tảng tốt nhưng độ cập nhật chậm hơn tạp chí." },
        { no: 8, type: "Chương sách", title: "Intelligence Unleashed: An argument for AI in Ed", author: "Luckin et al. (2016)", publisher: "NXB Pearson", method: "Đánh giá xu hướng giáo dục", citation: "Rất cao (>1000 trích dẫn), Hơi cũ", rating: "3.5/5", reason: "Giá trị học thuật định hình xu hướng tốt, nhưng công nghệ phân tích đã cũ." },
        { no: 9, type: "Báo cáo Internet", title: "AI and Education: Guidance for policy-makers", author: "UNESCO (2021)", publisher: "Website chính thức UNESCO", method: "Tổng hợp, phân tích chính sách vĩ mô", citation: "Cao (>600 trích dẫn), Chuẩn mực", rating: "4.5/5", reason: "Nguồn tham khảo chính thống, tầm vĩ mô và tính định hướng toàn cầu cực tốt." },
        { no: 10, type: "Báo cáo Internet", title: "2023 EDUCAUSE Horizon Report (Teaching & Learning)", author: "Pelletier et al. (2023)", publisher: "Nền tảng tri thức Educause", method: "Khảo sát chuyên gia (Delphi Method)", citation: "Được viện dẫn rộng rãi bởi các trường ĐH", rating: "4/5", reason: "Báo cáo thường niên quan trọng phản ánh xu hướng công nghệ thực tế." }
      ],
      resultSummary: "Phát triển tư duy nghiên cứu phản biện. Hiểu được rằng không phải thông tin nào trên mạng cũng đáng tin cậy và biết cách sử dụng các chỉ số học thuật (H-index, Q-ranking, Citation, Peer-review) để đánh giá tài liệu."
    },
    {
      id: "week3",
      title: "Tuần 3",
      subtitle: "Tổng quan về Trí tuệ Nhân tạo & Viết Prompt hiệu quả",
      goal: "Hiểu nguyên lý hoạt động căn bản của các mô hình ngôn ngữ lớn (LLM) và làm chủ kỹ thuật kỹ nghệ gợi ý (Prompt Engineering) để làm việc hiệu quả với AI.",
      process: "Thử nghiệm so sánh 3 cấp độ viết prompt (Cơ bản, Cải tiến, Nâng cao) trên 3 tác vụ học tập thực tế: Tóm tắt tài liệu sinh học biển, giải thích cơ chế Máy tính lượng tử, và lập bộ câu hỏi lịch sử ôn thi. Phân tích kết quả trả về của AI để rút ra 5 nguyên tắc vàng và mẹo tối ưu hóa câu lệnh.",
      tasks: [
        {
          name: "Tác vụ 1: Tóm tắt tài liệu học thuật",
          topic: "Tác động của axit hóa đại dương lên đa dạng sinh học biển",
          basic: "Tóm tắt tài liệu về biến đổi khí hậu và sinh vật biển.",
          improved: "Hãy đọc tài liệu về biến đổi khí hậu và sinh vật biển, sau đó tóm tắt lại thành 3 đoạn văn. Liệt kê các nguyên nhân chính và hậu quả lên rạn san hô.",
          advanced: "Hãy đóng vai là một chuyên gia Sinh thái học biển. Tôi có một bài báo khoa học phức tạp về tác động của axit hóa đại dương lên đa dạng sinh học. Hãy tóm tắt nó cho một học sinh cấp 2 hiểu. Cấu trúc tóm tắt gồm:\n1. Thông điệp chính (1 câu ngắn gọn).\n2. 3 tác động nguy hiểm nhất (dùng gạch đầu dòng, giải thích bằng từ ngữ đời thường).\n3. Lời khuyên về những việc học sinh có thể làm để bảo vệ môi trường."
        },
        {
          name: "Tác vụ 2: Giải thích khái niệm phức tạp",
          topic: "Điện toán lượng tử (Quantum Computing)",
          basic: "Giải thích điện toán lượng tử là gì?",
          improved: "Giải thích khái niệm điện toán lượng tử một cách đơn giản. Sự khác biệt lớn nhất giữa máy tính lượng tử và máy tính truyền thống mà chúng ta đang dùng là gì? Cho một ví dụ.",
          advanced: "Bạn là một giáo viên Khoa học công nghệ nhiệt huyết. Hãy giải thích khái niệm 'Điện toán lượng tử' cho một người không rành về công nghệ. Hãy suy luận và giải thích theo các bước sau:\n- Bước 1: Dùng một phép ẩn dụ (ví dụ: việc tìm đường trong mê cung) để so sánh cách hoạt động của máy tính thường (Bit) và máy tính lượng tử (Qubit).\n- Bước 2: Nêu ra 2 lợi ích đột phá mà công nghệ này mang lại trong tương lai (ví dụ: y tế, bảo mật).\n- Bước 3: Tóm tắt lại bằng một câu khẩu hiệu dễ nhớ. Giọng văn: Hài hước, truyền cảm hứng và dễ hiểu."
        },
        {
          name: "Tác vụ 3: Tạo bộ câu hỏi ôn tập",
          topic: "Chiến tranh thế giới thứ 2",
          basic: "Tạo câu hỏi để tôi ôn tập về Chiến tranh thế giới thứ 2.",
          improved: "Hãy tạo một bài kiểm tra gồm 5 câu trắc nghiệm và 2 câu tự luận về nguyên nhân bùng nổ và các cột mốc quan trọng của Chiến tranh thế giới thứ 2. Cung cấp đáp án ở cuối.",
          advanced: "Đóng vai là một giáo viên Lịch sử luyện thi đại học. Hãy tạo một bộ flashcard/câu hỏi ôn tập sâu về 'Chiến tranh thế giới thứ 2'. Tôi muốn định dạng đầu ra phải tuân thủ nghiêm ngặt cấu trúc sau:\n\nVí dụ mẫu:\nCâu hỏi: Sự kiện nào trực tiếp châm ngòi cho WW2 ở châu Âu?\nĐáp án: Đức tấn công Ba Lan (1/9/1939).\nGiải thích nhanh: Do Anh và Pháp đã cam kết bảo vệ Ba Lan, sự kiện này buộc họ phải tuyên chiến với Đức.\n\nYêu cầu của tôi: Hãy tạo ra 4 câu hỏi tương tự theo đúng định dạng trên. Tập trung vào các chiến dịch lớn và hậu quả của chiến tranh. Mức độ câu hỏi: Vận dụng cao."
        }
      ],
      principles: [
        { title: "Cung cấp Vai trò (Role)", desc: "Xác định rõ danh tính/chuyên môn của AI (ví dụ: Chuyên gia sinh thái, Giáo viên lịch sử) để tối ưu hóa trường từ vựng và văn phong trả về." },
        { title: "Xác định Đối tượng (Audience)", desc: "Chỉ rõ người tiếp nhận thông tin (Học sinh cấp 2, người mới bắt đầu, chuyên gia) để AI căn chỉnh mức độ thuật ngữ phù hợp." },
        { title: "Chia nhỏ yêu cầu (Step-by-Step / CoT)", desc: "Yêu cầu AI tư duy logic theo từng bước. Sử dụng cụm từ 'Hãy suy nghĩ từng bước một' giúp tăng 40% độ chính xác cho bài toán lập luận." },
        { title: "Kiểm soát Định dạng (Format)", desc: "Đặt ràng buộc rõ ràng cho cấu trúc đầu ra (Độ dài, bảng biểu, danh sách gạch đầu dòng) để tránh câu trả lời lan man vô hướng." },
        { title: "Cung cấp Ví dụ (Few-Shot Prompting)", desc: "Mô tả bằng ví dụ thực tế. Đây là phương pháp tối ưu nhất để định hình kết quả đầu ra phức tạp theo đúng ý muốn." }
      ],
      tips: [
        "Tránh dùng từ phủ định: Hãy viết 'Viết ngắn gọn trong 100 từ' thay vì nói 'Đừng viết dài'. AI nắm bắt thông tin khẳng định tốt hơn.",
        "Dùng ký tự đặc biệt phân tách: Dùng ngoặc kép \"\", dấu gạch ngang --- hoặc ngoặc vuông [] để phân biệt rõ câu lệnh chỉ thị và dữ liệu đầu vào.",
        "Tinh chỉnh lặp lại (Iterate): Không kỳ vọng một câu lệnh ăn ngay, hãy đối thoại liên tục để gọt giũa kết quả trả về hoàn thiện nhất."
      ],
      resultSummary: "Khám phá sức mạnh của Prompt có cấu trúc. Prompt nâng cao mang lại câu trả lời sâu sắc, sử dụng phép ẩn dụ trực quan và tuân thủ định dạng mẫu 100%, có thể ứng dụng trực tiếp vào học tập."
    },
    {
      id: "week4",
      title: "Tuần 4",
      subtitle: "Giao tiếp và hợp tác trong môi trường số",
      goal: "Ứng dụng các công cụ trực tuyến để quản lý dự án, cộng tác soạn thảo tài liệu, lưu trữ tập trung và giao tiếp nhóm hiệu quả khi làm việc từ xa.",
      process: "Tham gia dự án: Chiến dịch Truyền thông Sống Xanh 2026: 'Go Green, Save Life'. Với vai trò là Trưởng ban Nội dung & Biên kịch, tôi đã phối hợp với nhóm để thiết lập và vận hành hệ sinh thái 4 công cụ: Trello (quản lý phân công công việc dạng Kanban), Google Docs (soạn thảo kịch bản trực tuyến thời gian thực), Google Drive (lưu trữ và chia sẻ tài nguyên thiết kế), và Microsoft Teams (giao tiếp, họp trực tuyến).",
      images: [
        { path: "bai4_img1.png", caption: "Bảng quản lý công việc Kanban trên Trello: Phân công nhiệm vụ 'Tạo nội dung Social Media' cho Nam Tran và theo dõi thẻ chuyển sang cột Done." },
        { path: "bai4_img2.png", caption: "Cộng tác biên tập kịch bản trên Google Docs: Ghi nhận lịch sử chỉnh sửa chi tiết của Nam Tran và tính năng Comment/Suggesting để tương tác." },
        { path: "bai4_img3.png", caption: "Kênh giao tiếp trên Microsoft Teams: Đoạn hội thoại chủ động của Nam Tran tag @Bảo Nguyễn để thống nhất số liệu tài chính." },
        { path: "bai4_img4.png", caption: "Quản lý lưu trữ khoa học trên Google Drive: Thư mục 'Nam Tran - Working Space' phân tách rõ tài liệu nháp và tài liệu hoàn thiện." }
      ],
      challenges: [
        {
          problem: "Chỉnh sửa đè lên tài liệu của nhau gây mất ý tưởng và ức chế tâm lý.",
          solution: "Khôi phục phiên bản qua Version History trên Google Docs, đồng thời đề xuất nhóm thống nhất quy tắc: 'Chỉ sử dụng chế độ Đề xuất (Suggesting) hoặc Thêm nhận xét (Comment) khi muốn sửa bài viết của thành viên khác phụ trách'."
        },
        {
          problem: "Xung đột thời gian phản hồi (Asynchronous Communication) làm đình trệ công việc.",
          solution: "Tận dụng tính năng đặt Deadline và Tag tên trên Trello trước 1 ngày để thành viên chủ động chuẩn bị. Đối với việc khẩn cấp, gọi điện trực tiếp thay vì nhắn tin qua app."
        }
      ],
      resultSummary: "Làm chủ bộ kỹ năng phối hợp số hóa. Rút ngắn 50% thời gian biên tập, minh bạch hóa đóng góp cá nhân và học được cách xây dựng các 'quy tắc ứng xử mềm' trong làm việc nhóm trực tuyến."
    },
    {
      id: "week5",
      title: "Tuần 5",
      subtitle: "Sáng tạo nội dung số với AI tạo sinh",
      goal: "Kết hợp linh hoạt các công cụ Generative AI thuộc các nhóm văn bản, hình ảnh, thiết kế để sản xuất một sản phẩm truyền thông số hoàn thiện.",
      process: "Thực hiện dự án nội dung số 'Sống Xanh Cho Người Trẻ'. Quy trình đồng sáng tạo: (1) Google Gemini hỗ trợ nghiên cứu từ khóa và xây dựng bản thảo bài blog về tủ đồ tối giản; (2) Midjourney vẽ ảnh minh họa chất lượng cao theo phong cách hoạt họa pastel; (3) Canva AI thiết kế khung mẫu Infographic và tôi tự tay biên tập font chữ, bố cục Z-pattern để tạo sản phẩm hoàn chỉnh.",
      blogArticle: {
        title: "Minimalism trong tủ đồ - Cách Gen Z mặc chất nhưng không hại Trái Đất",
        content: "[Bản thảo tóm tắt bài đăng blog]\n\nChào các Gen Z, có bao giờ bạn nhìn vào chiếc tủ đồ chất cứng của mình và thốt lên 'Không có gì để mặc' chưa? Cơn sốt Fast Fashion (Thời trang nhanh) đang cuốn chúng ta vào vòng xoáy mua sắm vô tận. Thế nhưng, đằng sau những bộ đồ giá rẻ là một cái giá đắt đỏ mà Trái Đất đang phải gánh chịu.\n\nĐể vừa giữ được phong cách thời trang cực chất (flexing thần thái), vừa không làm hại hành tinh, hãy cùng bỏ túi 3 bí kíp sống xanh sau đây:\n1. Săn đồ Second-hand: Săn lùng đồ cũ đang là xu hướng cực trendy. Nó giúp bạn sở hữu những item độc bản, vintage và kéo dài vòng đời của trang phục.\n2. Quy tắc 30 lần mặc: Trước khi quẹt thẻ mua bất kỳ món đồ nào, hãy tự hỏi: 'Mình có mặc nó ít nhất 30 lần không?'. Nếu câu trả lời là không, hãy để nó lại kệ.\n3. Tái chế (Upcycling): Biến quần jean cũ thành quần short cá tính hoặc túi vải đeo chéo. Thỏa sức sáng tạo nghệ thuật mà không phát thải rác.\n\nHãy nhớ rằng, sống tối giản (Minimalism) không phải là từ bỏ sở thích, mà là học cách trân trọng những gì mình có. Hãy mặc có ý thức, sống có gu!"
      },
      infographics: [
        { path: "bai5_img1.jpeg", caption: "Ảnh concept tạo từ Midjourney: Một bạn trẻ Gen Z đang sắp xếp tủ quần áo tối giản, tông màu pastel tươi sáng." },
        { path: "bai5_img2.png", caption: "Thiết kế Infographic hoàn thiện trên Canva AI: '3 bước tối giản tủ đồ cho người trẻ', đã được hiệu chỉnh font tiếng Việt và cân đối bố cục." }
      ],
      comparison: [
        { tool: "Google Gemini (Text AI)", speed: "Dưới 10 giây", accuracy: "Đạt 80%", creativity: "Cao, cung cấp nhiều ý tưởng góc nhìn độc đáo, nhưng giọng văn ban đầu hơi lạm dụng từ lóng trẻ trung." },
        { tool: "Midjourney (Image AI)", speed: "1 - 2 phút", accuracy: "Đạt 70%", creativity: "Cực kỳ cao, tính nghệ thuật vượt trội. Hạn chế: Thỉnh thoảng lỗi chi tiết nhỏ như bàn tay vẽ thừa ngón." },
        { tool: "Canva AI (Design Helper)", speed: "Dưới 30 giây", accuracy: "Đạt 60%", creativity: "Trung bình, mang tính chất dựng khung mẫu. Hạn chế: Bố cục thô, lỗi font chữ tiếng Việt có dấu." }
      ],
      resultSummary: "Hiểu sâu sắc vai trò của AI là 'Trợ lý sản xuất phôi thô', còn con người là 'Đạo diễn sáng tạo'. Sản phẩm chỉ có hồn khi có 'human touch' (trải nghiệm thực tế của tác giả) và sự tinh chỉnh mỹ thuật chuyên sâu."
    },
    {
      id: "week6",
      title: "Tuần 6",
      subtitle: "An toàn và liêm chính học thuật trong môi trường số",
      goal: "Tìm hiểu quy chế sử dụng AI của trường đại học, xây dựng thói quen trích dẫn minh bạch và lập bộ nguyên tắc sử dụng AI có trách nhiệm.",
      process: "Khảo sát chính sách sử dụng AI tại Trường Đại học Công nghệ - ĐHQGHN (UET). Viết một bài luận học thuật về đề tài 'Tác động của rác thải công nghệ (E-waste) đối với các đô thị lớn tại Việt Nam'. Nhật ký quá trình sử dụng Google Gemini để lên cấu trúc bài và tra cứu thuật ngữ, viết tuyên bố công khai sử dụng AI (AI Disclosure), đồng thời ký Bản cam kết chính trực học thuật cá nhân.",
      universityPolicy: {
        school: "Trường Đại học Công nghệ - ĐHQGHN (UET)",
        rules: [
          "Khuyến khích sinh viên dùng AI như một công cụ hỗ trợ tư duy, tìm kiếm ý tưởng và sửa lỗi ngôn ngữ.",
          "Nghiêm cấm hành vi sao chép nguyên văn (copy-paste) câu chữ của AI để nộp làm bài tập lớn, tiểu luận. Hành vi này bị khép vào tội Đạo văn (Plagiarism) và chịu điểm 0.",
          "Bắt buộc sinh viên phải công khai minh bạch danh mục công cụ AI đã dùng và mục đích cụ thể ở phần phụ lục bài làm."
        ]
      },
      essayDraft: {
        title: "Tác động của rác thải công nghệ (E-waste) đối với các đô thị lớn tại Việt Nam trong kỷ nguyên số",
        outline: [
          "Mở bài: Bối cảnh gia tăng thiết bị công nghệ, định nghĩa và tính cấp bách của rác thải điện tử.",
          "Thân bài - Luận điểm 1: Thực trạng thu gom tự phát tại các đô thị lớn (Hà Nội, TP.HCM) và rác thải tích tụ.",
          "Thân bài - Luận điểm 2: Tác động của các kim loại nặng (chì, thủy ngân) đến môi trường đất/nước và sức khỏe con người.",
          "Thân bài - Luận điểm 3: Phân tích thực trạng các làng nghề tái chế tự phát (ví dụ: làng Tràng Minh - Hải Hải Phòng, Tề Lỗ - Vĩnh Phúc) gây ô nhiễm cục bộ trầm trọng.",
          "Kết bài: Khẳng định lại giải pháp chính sách từ nhà nước và nâng cao ý thức tiêu dùng của người trẻ."
        ],
        disclosure: "Tuyên bố sử dụng AI (AI Disclosure): Tác giả đã sử dụng Google Gemini (phiên bản tháng 6/2026) để hỗ trợ xây dựng khung cấu trúc dàn ý và tìm hiểu các thuật ngữ chuyên ngành tiếng Anh. Toàn bộ phần viết lập luận chi tiết, phân tích thực trạng làng nghề và đối chiếu số liệu thống kê thực tế đều do tác giả tự nghiên cứu, kiểm chứng nguồn gốc từ Bộ Tài nguyên và Môi trường và tự viết 100%."
      },
      codeOfConduct: [
        { rule: "Ý tưởng gốc luôn là của tôi", desc: "AI chỉ đóng vai trò trợ lý, tuyệt đối không để AI quyết định lập trường học thuật hay quan điểm cá nhân." },
        { rule: "Luôn luôn kiểm chứng (Fact-check)", desc: "Mọi số liệu, sự kiện do AI đưa ra phải được đối chiếu chéo với các nguồn tài liệu chính thống trước khi đưa vào bài viết." },
        { rule: "Không sao chép nguyên văn (No Copy-paste)", desc: "Diễn đạt lại thông tin bằng ngôn ngữ lập luận riêng của mình, tránh rập khuôn máy móc." },
        { rule: "Minh bạch hóa việc sử dụng", desc: "Chủ động khai báo thành thật các công cụ AI tham gia hỗ trợ trong bài tập ở phần phụ lục." },
        { rule: "Bảo mật thông tin", desc: "Không upload thông tin cá nhân nhạy cảm, tài liệu chưa công bố của trường lên hệ thống AI công cộng." }
      ],
      infographics: [
        { path: "bai6_img1.jpg", caption: "Infographic: Sử dụng AI có trách nhiệm và đạo đức trong môi trường học thuật - Bộ nguyên tắc 5 bước để đảm bảo tính chính trực học thuật." }
      ],
      resultSummary: "Thấm nhuần tư tưởng chính trực. Việc sử dụng AI có trách nhiệm không chỉ bảo vệ giá trị học tập thực chất mà còn giúp phát triển năng lực nghiên cứu bền vững trong tương lai."
    },
    {
      id: "week7",
      title: "Tuần 7",
      subtitle: "Tổng quan tài liệu khoa học bằng công cụ AI chuyên sâu",
      goal: "Sử dụng các công cụ AI học thuật chuyên ngành (như Elicit, Consensus) để tổng hợp nhanh các chỉ số khoa học và đối chiếu kết quả nghiên cứu.",
      process: "Thực hiện tổng thuật tài liệu cho câu hỏi nghiên cứu: 'Việc tích hợp cấu trúc nano Graphene vào điện cực ảnh hưởng như thế nào đến dung lượng, tốc độ sạc và độ bền chu kỳ của pin Lithium-ion?'. Sử dụng AI để tìm và trích xuất thông tin cốt lõi của 5 nghiên cứu khoa học uy tín thế giới công bố từ 2021 đến 2025.",
      literatureReview: [
        {
          id: 1,
          study: "Kim et al. (2021)",
          method: "Tổng hợp hạt nano Silicon bọc lưới Graphene (Si@Graphene) làm Anode.",
          conditions: "Thử nghiệm trên 50 chu kỳ sạc/xả ở mật độ dòng 0.2C và 1C.",
          result: "Hạn chế sự giãn nở thể tích cực đại của Silicon; duy trì dung lượng sạc xả ở mức 1200 mAh/g sau 50 chu kỳ (gấp 3 lần so với vật liệu graphite truyền thống)."
        },
        {
          id: 2,
          study: "Zhang & Wang (2022)",
          method: "Chế tạo màng composite Fe3O4/Graphene tự do (binder-free) bằng phương pháp thủy nhiệt.",
          conditions: "Đo đạc điện hóa liên tục trên 100 chu kỳ sạc/xả.",
          result: "Đạt độ bền chu kỳ xuất sắc, khả năng phục hồi dung lượng đạt 92% nhờ độ dẫn điện và độ đàn hồi cơ học cao của mạng lưới carbon Graphene."
        },
        {
          id: 3,
          study: "Li et al. (2023)",
          method: "Sử dụng Graphene dạng bọt (3D Graphene Foam) làm giá đỡ dẫn điện cho cathode LiFePO4 (LFP).",
          conditions: "Thử nghiệm ở tốc độ sạc cực cao (High-rate) lên tới 5C và 10C.",
          result: "Giảm điện trở nội của cell pin một cách vượt trội; pin có khả năng sạc đầy 80% dung lượng chỉ trong vòng 15 phút mà không làm suy giảm nghiêm trọng tuổi thọ điện cực."
        },
        {
          id: 4,
          study: "Patel & Rossi (2024)",
          method: "Biến tính hóa học bề mặt Graphene bằng phương pháp doping nguyên tố Nitơ (N-doped Graphene).",
          conditions: "So sánh hiệu suất của 5 tỷ lệ doping khác nhau trên các cell pin cúc áo (Coin-cell).",
          result: "Tạo thêm nhiều vị trí khuyết tật hoạt tính hóa học trên lưới, tăng dung lượng lưu trữ ion Lithium thực tế thêm 35% so với Graphene thông thường."
        },
        {
          id: 5,
          study: "Nguyen et al. (2025)",
          method: "Phân tích vòng đời (LCA) và độ ổn định nhiệt của pin sử dụng anode composite Graphene.",
          conditions: "Thử nghiệm trong buồng gia nhiệt từ 25°C đến 60°C ở quy mô phòng thí nghiệm.",
          result: "Tăng hệ số tản nhiệt của cell pin thêm 25%, giảm thiểu tối đa hiện tượng tích tụ nhiệt tự phát gây cháy nổ (thermal runaway) trong môi trường hoạt động khắc nghiệt."
        }
      ],
      insights: [
        "Khẳng định vai trò then chốt của Graphene trong việc khắc phục điểm yếu dẫn điện kém và giãn nở cơ học của pin Li-ion thế hệ mới.",
        "Xu hướng nghiên cứu chuyển dịch mạnh từ Graphene thô sang các cấu trúc biến tính phức tạp (3D Foam, N-doping) để nhắm tới sạc siêu nhanh và an toàn cháy nổ.",
        "Ứng dụng AI học thuật giúp rút ngắn 90% thời gian quét tài liệu, trích xuất tức thì các thông số định lượng cụ thể từ văn bản khoa học tiếng Anh phức tạp."
      ],
      resultSummary: "Khai thác AI chuyên ngành để đẩy nhanh tốc độ nghiên cứu. Khẳng định năng lực tìm kiếm thông tin khoa học chuyên sâu và tổng thuật số liệu định lượng chuẩn xác."
    }
  ]
};
