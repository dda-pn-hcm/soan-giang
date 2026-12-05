import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>SOẠN GIẢNG</h1>
        <p>Ứng dụng hỗ trợ giáo viên xây dựng kế hoạch bài dạy</p>
      </header>

      <main className="container">
        <section className="card">
          <h2>Thông tin bài dạy</h2>

          <div className="form-group">
            <label>Môn học</label>
            <select>
              <option>Công nghệ</option>
              <option>Tin học</option>
            </select>
          </div>

          <div className="form-group">
            <label>Khối lớp</label>
            <select>
              <option>Lớp 6</option>
              <option>Lớp 7</option>
              <option>Lớp 8</option>
              <option>Lớp 9</option>
            </select>
          </div>

          <div className="form-group">
            <label>Tên bài học</label>
            <input
              type="text"
              placeholder="Ví dụ: Bài 2. Hình chiếu vuông góc"
            />
          </div>

          <div className="form-group">
            <label>Số tiết</label>
            <input type="number" min="1" defaultValue="1" />
          </div>

          <div className="form-group">
            <label>Yêu cầu cần đạt</label>
            <textarea
              rows={6}
              placeholder="Nhập yêu cầu cần đạt của bài học..."
            />
          </div>

          <div className="options">
            <label>
              <input type="checkbox" /> Tích hợp năng lực số
            </label>

            <label>
              <input type="checkbox" /> Tích hợp giáo dục AI
            </label>

            <label>
              <input type="checkbox" /> Hoạt động nhóm
            </label>

            <label>
              <input type="checkbox" /> Phiếu học tập
            </label>
          </div>

          <button className="create-button">
            TẠO GIÁO ÁN
          </button>
        </section>
      </main>
    </div>
  )
}

export default App