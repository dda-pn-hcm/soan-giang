import { useEffect, useState } from 'react'
import {
  AlignmentType,
  Document,
  Packer,
  Paragraph,
  TextRun,
} from 'docx'

import './App.css'

const DRAFT_KEY = 'soan-giang-ban-nhap-v3'
const LIBRARY_KEY = 'soan-giang-thu-vien-v1'

type GiaoAn = {
  id: string
  updatedAt: string

  monHoc: string
  khoiLop: string
  tenBai: string
  soTiet: number
  yeuCau: string

  nangLucSo: boolean
  giaoDucAI: boolean
  hoatDongNhom: boolean
  phieuHocTap: boolean

  nangLuc: string
  phamChat: string
  thietBi: string
  khoiDong: string
  hinhThanhKienThuc: string
  luyenTap: string
  vanDung: string
  danhGia: string

  daTao: boolean
}

function App() {
  // =====================================================
  // THÔNG TIN BÀI HỌC
  // =====================================================

  const [monHoc, setMonHoc] = useState('Công nghệ')
  const [khoiLop, setKhoiLop] = useState('Lớp 6')
  const [tenBai, setTenBai] = useState('')
  const [soTiet, setSoTiet] = useState(1)
  const [yeuCau, setYeuCau] = useState('')

  // =====================================================
  // TÙY CHỌN
  // =====================================================

  const [nangLucSo, setNangLucSo] = useState(false)
  const [giaoDucAI, setGiaoDucAI] = useState(false)
  const [hoatDongNhom, setHoatDongNhom] = useState(false)
  const [phieuHocTap, setPhieuHocTap] = useState(false)

  // =====================================================
  // NỘI DUNG GIÁO ÁN
  // =====================================================

  const [nangLuc, setNangLuc] = useState('')
  const [phamChat, setPhamChat] = useState('')
  const [thietBi, setThietBi] = useState('')
  const [khoiDong, setKhoiDong] = useState('')
  const [hinhThanhKienThuc, setHinhThanhKienThuc] =
    useState('')
  const [luyenTap, setLuyenTap] = useState('')
  const [vanDung, setVanDung] = useState('')
  const [danhGia, setDanhGia] = useState('')

  // =====================================================
  // TRẠNG THÁI
  // =====================================================

  const [daTao, setDaTao] = useState(false)
  const [coBanNhap, setCoBanNhap] = useState(false)

  const [currentId, setCurrentId] =
    useState<string | null>(null)

  const [danhSachGiaoAn, setDanhSachGiaoAn] =
    useState<GiaoAn[]>([])

  // =====================================================
  // ĐỌC DỮ LIỆU KHI KHỞI ĐỘNG
  // =====================================================

  useEffect(() => {
    const banNhap = localStorage.getItem(DRAFT_KEY)

    if (banNhap) {
      setCoBanNhap(true)
    }

    const thuVien = localStorage.getItem(LIBRARY_KEY)

    if (thuVien) {
      try {
        const data = JSON.parse(thuVien)

        if (Array.isArray(data)) {
          setDanhSachGiaoAn(data)
        }
      } catch {
        console.log('Không đọc được thư viện giáo án.')
      }
    }
  }, [])

  // =====================================================
  // LẤY DỮ LIỆU HIỆN TẠI
  // =====================================================

  function layDuLieuHienTai(id: string): GiaoAn {
    return {
      id,
      updatedAt: new Date().toISOString(),

      monHoc,
      khoiLop,
      tenBai,
      soTiet,
      yeuCau,

      nangLucSo,
      giaoDucAI,
      hoatDongNhom,
      phieuHocTap,

      nangLuc,
      phamChat,
      thietBi,
      khoiDong,
      hinhThanhKienThuc,
      luyenTap,
      vanDung,
      danhGia,

      daTao,
    }
  }

  // =====================================================
  // NẠP GIÁO ÁN VÀO FORM
  // =====================================================

  function napDuLieu(data: GiaoAn) {
    setCurrentId(data.id || null)

    setMonHoc(data.monHoc ?? 'Công nghệ')
    setKhoiLop(data.khoiLop ?? 'Lớp 6')
    setTenBai(data.tenBai ?? '')
    setSoTiet(data.soTiet ?? 1)
    setYeuCau(data.yeuCau ?? '')

    setNangLucSo(data.nangLucSo ?? false)
    setGiaoDucAI(data.giaoDucAI ?? false)
    setHoatDongNhom(data.hoatDongNhom ?? false)
    setPhieuHocTap(data.phieuHocTap ?? false)

    setNangLuc(data.nangLuc ?? '')
    setPhamChat(data.phamChat ?? '')
    setThietBi(data.thietBi ?? '')
    setKhoiDong(data.khoiDong ?? '')
    setHinhThanhKienThuc(
      data.hinhThanhKienThuc ?? ''
    )
    setLuyenTap(data.luyenTap ?? '')
    setVanDung(data.vanDung ?? '')
    setDanhGia(data.danhGia ?? '')

    setDaTao(data.daTao ?? false)
  }

  // =====================================================
  // TẠO GIÁO ÁN MẪU
  // =====================================================

  function taoGiaoAn() {
    if (tenBai.trim() === '') {
      alert('Vui lòng nhập tên bài học.')
      return
    }

    if (yeuCau.trim() === '') {
      alert('Vui lòng nhập yêu cầu cần đạt.')
      return
    }

    let noiDungNangLuc =
      'Học sinh vận dụng kiến thức, kĩ năng của bài học để thực hiện nhiệm vụ học tập và giải quyết các tình huống phù hợp.'

    if (nangLucSo) {
      noiDungNangLuc +=
        '\nSử dụng công cụ và học liệu số phù hợp trong quá trình học tập.'
    }

    if (giaoDucAI) {
      noiDungNangLuc +=
        '\nNhận biết và sử dụng công cụ AI phù hợp, có trách nhiệm trong hoạt động học tập.'
    }

    setNangLuc(noiDungNangLuc)

    setPhamChat(
      'Chăm chỉ, trách nhiệm, chủ động và hợp tác trong quá trình thực hiện nhiệm vụ học tập.'
    )

    setThietBi(
      phieuHocTap
        ? 'Máy tính, máy chiếu, sách giáo khoa, học liệu phù hợp và phiếu học tập.'
        : 'Máy tính, máy chiếu, sách giáo khoa và các học liệu phù hợp với nội dung bài học.'
    )

    setKhoiDong(
      'Giáo viên tổ chức một tình huống gợi mở liên quan đến nội dung bài học nhằm tạo hứng thú và xác định nhiệm vụ học tập.'
    )

    setHinhThanhKienThuc(
      hoatDongNhom
        ? 'Học sinh nghiên cứu học liệu, làm việc theo nhóm, thực hiện nhiệm vụ, trao đổi và trình bày kết quả để hình thành kiến thức mới.'
        : 'Học sinh nghiên cứu học liệu, thực hiện nhiệm vụ và trao đổi để hình thành kiến thức mới.'
    )

    setLuyenTap(
      'Học sinh thực hiện các câu hỏi hoặc nhiệm vụ nhằm củng cố kiến thức và kĩ năng vừa hình thành.'
    )

    setVanDung(
      'Học sinh vận dụng kiến thức đã học để giải quyết một tình huống thực tiễn phù hợp.'
    )

    setDanhGia(
      'Giáo viên đánh giá thông qua quá trình tham gia hoạt động, sản phẩm học tập và mức độ hoàn thành yêu cầu cần đạt.'
    )

    setDaTao(true)

    setTimeout(() => {
      document
        .getElementById('giao-an')
        ?.scrollIntoView({
          behavior: 'smooth',
        })
    }, 150)
  }

  // =====================================================
  // BẢN NHÁP
  // =====================================================

  function luuBanNhap() {
    const id = currentId ?? ''

    const duLieu = layDuLieuHienTai(id)

    localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify(duLieu)
    )

    setCoBanNhap(true)

    alert('Đã lưu bản nháp.')
  }

  function moBanNhap() {
    const duLieuDaLuu =
      localStorage.getItem(DRAFT_KEY)

    if (!duLieuDaLuu) {
      alert('Chưa có bản nháp nào.')
      return
    }

    try {
      const data =
        JSON.parse(duLieuDaLuu) as GiaoAn

      napDuLieu(data)

      alert('Đã mở bản nháp.')

      setTimeout(() => {
        if (data.daTao) {
          document
            .getElementById('giao-an')
            ?.scrollIntoView({
              behavior: 'smooth',
            })
        }
      }, 150)
    } catch {
      alert(
        'Bản nháp bị lỗi hoặc không đọc được.'
      )
    }
  }

  function xoaBanNhap() {
    const dongY = window.confirm(
      'Bạn có chắc muốn xóa bản nháp?'
    )

    if (!dongY) return

    localStorage.removeItem(DRAFT_KEY)

    setCoBanNhap(false)

    alert('Đã xóa bản nháp.')
  }

  // =====================================================
  // THƯ VIỆN GIÁO ÁN
  // =====================================================

  function luuGiaoAn() {
    if (tenBai.trim() === '') {
      alert(
        'Vui lòng nhập tên bài học trước khi lưu.'
      )
      return
    }

    if (yeuCau.trim() === '') {
      alert(
        'Vui lòng nhập yêu cầu cần đạt trước khi lưu.'
      )
      return
    }

    const id =
      currentId ?? Date.now().toString()

    const duLieu = layDuLieuHienTai(id)

    let danhSachMoi: GiaoAn[]

    if (currentId) {
      danhSachMoi = danhSachGiaoAn.map(
        (item) =>
          item.id === currentId
            ? duLieu
            : item
      )
    } else {
      danhSachMoi = [
        duLieu,
        ...danhSachGiaoAn,
      ]
    }

    setDanhSachGiaoAn(danhSachMoi)

    setCurrentId(id)

    localStorage.setItem(
      LIBRARY_KEY,
      JSON.stringify(danhSachMoi)
    )

    alert(
      currentId
        ? 'Đã cập nhật giáo án.'
        : 'Đã lưu giáo án vào thư viện.'
    )
  }

  function moGiaoAn(data: GiaoAn) {
    napDuLieu(data)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  function xoaGiaoAn(id: string) {
    const giaoAn =
      danhSachGiaoAn.find(
        (item) => item.id === id
      )

    const dongY = window.confirm(
      `Bạn có chắc muốn xóa "${
        giaoAn?.tenBai ?? 'giáo án này'
      }"?`
    )

    if (!dongY) return

    const danhSachMoi =
      danhSachGiaoAn.filter(
        (item) => item.id !== id
      )

    setDanhSachGiaoAn(danhSachMoi)

    localStorage.setItem(
      LIBRARY_KEY,
      JSON.stringify(danhSachMoi)
    )

    if (currentId === id) {
      resetForm()
    }
  }

  // =====================================================
  // TẠO MỚI
  // =====================================================

  function resetForm() {
    setCurrentId(null)

    setMonHoc('Công nghệ')
    setKhoiLop('Lớp 6')
    setTenBai('')
    setSoTiet(1)
    setYeuCau('')

    setNangLucSo(false)
    setGiaoDucAI(false)
    setHoatDongNhom(false)
    setPhieuHocTap(false)

    setNangLuc('')
    setPhamChat('')
    setThietBi('')
    setKhoiDong('')
    setHinhThanhKienThuc('')
    setLuyenTap('')
    setVanDung('')
    setDanhGia('')

    setDaTao(false)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  function taoMoi() {
    const coNoiDung =
      tenBai.trim() !== '' ||
      yeuCau.trim() !== '' ||
      daTao

    if (coNoiDung) {
      const dongY = window.confirm(
        'Tạo giáo án mới? Nội dung chưa lưu hiện tại có thể bị mất.'
      )

      if (!dongY) return
    }

    resetForm()
  }

  // =====================================================
  // XUẤT WORD
  // =====================================================

  function taoDoanVan(
    noiDung: string,
    bold = false
  ) {
    const cacDong =
      noiDung.trim() === ''
        ? ['']
        : noiDung.split('\n')

    return cacDong.map(
      (dong) =>
        new Paragraph({
          spacing: {
            after: 120,
            line: 360,
          },

          children: [
            new TextRun({
              text: dong,
              bold,
              font: 'Times New Roman',
              size: 26,
            }),
          ],
        })
    )
  }

  function tieuDeMuc(text: string) {
    return new Paragraph({
      spacing: {
        before: 200,
        after: 120,
      },

      children: [
        new TextRun({
          text,
          bold: true,
          font: 'Times New Roman',
          size: 26,
        }),
      ],
    })
  }

  function tieuDeNho(text: string) {
    return new Paragraph({
      spacing: {
        before: 100,
        after: 80,
      },

      children: [
        new TextRun({
          text,
          bold: true,
          font: 'Times New Roman',
          size: 26,
        }),
      ],
    })
  }

  async function xuatWord() {
    if (!daTao) {
      alert(
        'Vui lòng tạo giáo án trước khi xuất Word.'
      )
      return
    }

    if (tenBai.trim() === '') {
      alert('Chưa có tên bài học.')
      return
    }

    try {
      const noiDungWord: Paragraph[] = []

      // -----------------------------------------------
      // TIÊU ĐỀ
      // -----------------------------------------------

      noiDungWord.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,

          spacing: {
            after: 100,
          },

          children: [
            new TextRun({
              text: 'KẾ HOẠCH BÀI DẠY',
              bold: true,
              font: 'Times New Roman',
              size: 28,
            }),
          ],
        })
      )

      noiDungWord.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,

          spacing: {
            after: 240,
          },

          children: [
            new TextRun({
              text: tenBai,
              bold: true,
              font: 'Times New Roman',
              size: 28,
            }),
          ],
        })
      )

      // -----------------------------------------------
      // THÔNG TIN CHUNG
      // -----------------------------------------------

      noiDungWord.push(
        new Paragraph({
          children: [
            new TextRun({
              text: 'Môn học: ',
              bold: true,
              font: 'Times New Roman',
              size: 26,
            }),

            new TextRun({
              text: monHoc,
              font: 'Times New Roman',
              size: 26,
            }),
          ],
        })
      )

      noiDungWord.push(
        new Paragraph({
          children: [
            new TextRun({
              text: 'Khối lớp: ',
              bold: true,
              font: 'Times New Roman',
              size: 26,
            }),

            new TextRun({
              text: khoiLop,
              font: 'Times New Roman',
              size: 26,
            }),
          ],
        })
      )

      noiDungWord.push(
        new Paragraph({
          spacing: {
            after: 200,
          },

          children: [
            new TextRun({
              text: 'Thời lượng: ',
              bold: true,
              font: 'Times New Roman',
              size: 26,
            }),

            new TextRun({
              text: `${soTiet} tiết`,
              font: 'Times New Roman',
              size: 26,
            }),
          ],
        })
      )

      // -----------------------------------------------
      // I
      // -----------------------------------------------

      noiDungWord.push(
        tieuDeMuc('I. MỤC TIÊU')
      )

      noiDungWord.push(
        tieuDeNho(
          '1. Yêu cầu cần đạt'
        )
      )

      noiDungWord.push(
        ...taoDoanVan(yeuCau)
      )

      noiDungWord.push(
        tieuDeNho('2. Năng lực')
      )

      noiDungWord.push(
        ...taoDoanVan(nangLuc)
      )

      noiDungWord.push(
        tieuDeNho('3. Phẩm chất')
      )

      noiDungWord.push(
        ...taoDoanVan(phamChat)
      )

      // -----------------------------------------------
      // II
      // -----------------------------------------------

      noiDungWord.push(
        tieuDeMuc(
          'II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU'
        )
      )

      noiDungWord.push(
        ...taoDoanVan(thietBi)
      )

      // -----------------------------------------------
      // III
      // -----------------------------------------------

      noiDungWord.push(
        tieuDeMuc(
          'III. TIẾN TRÌNH DẠY HỌC'
        )
      )

      noiDungWord.push(
        tieuDeNho(
          '1. Hoạt động khởi động'
        )
      )

      noiDungWord.push(
        ...taoDoanVan(khoiDong)
      )

      noiDungWord.push(
        tieuDeNho(
          '2. Hoạt động hình thành kiến thức'
        )
      )

      noiDungWord.push(
        ...taoDoanVan(
          hinhThanhKienThuc
        )
      )

      noiDungWord.push(
        tieuDeNho(
          '3. Hoạt động luyện tập'
        )
      )

      noiDungWord.push(
        ...taoDoanVan(luyenTap)
      )

      noiDungWord.push(
        tieuDeNho(
          '4. Hoạt động vận dụng'
        )
      )

      noiDungWord.push(
        ...taoDoanVan(vanDung)
      )

      // -----------------------------------------------
      // IV
      // -----------------------------------------------

      noiDungWord.push(
        tieuDeMuc('IV. ĐÁNH GIÁ')
      )

      noiDungWord.push(
        ...taoDoanVan(danhGia)
      )

      // -----------------------------------------------
      // TẠO FILE WORD
      // -----------------------------------------------

      const doc = new Document({
        sections: [
          {
            properties: {
              page: {
                margin: {
                  top: 1134,
                  right: 1134,
                  bottom: 1134,
                  left: 1701,
                },
              },
            },

            children: noiDungWord,
          },
        ],
      })

      const blob =
        await Packer.toBlob(doc)

      const url =
        URL.createObjectURL(blob)

      const link =
        document.createElement('a')

      const tenFile =
        tenBai
          .replace(
            /[<>:"/\\|?*]/g,
            ''
          )
          .replace(/\s+/g, '_')

      link.href = url

      link.download =
        `Giao_an_${tenFile}.docx`

      document.body.appendChild(link)

      link.click()

      document.body.removeChild(link)

      URL.revokeObjectURL(url)
    } catch (error) {
      console.error(error)

      alert(
        'Có lỗi khi tạo file Word.'
      )
    }
  }

  // =====================================================
  // HIỂN THỊ NGÀY
  // =====================================================

  function hienThiNgay(
    iso: string
  ) {
    try {
      return new Date(
        iso
      ).toLocaleString('vi-VN')
    } catch {
      return ''
    }
  }

  // =====================================================
  // GIAO DIỆN
  // =====================================================

  return (
    <div className="app">
      <header className="header">

        <h1>SOẠN GIẢNG</h1>

        <p>
          Ứng dụng hỗ trợ giáo viên
          xây dựng kế hoạch bài dạy
        </p>

      </header>

      <main className="container">

        {/* ============================================= */}
        {/* THƯ VIỆN */}
        {/* ============================================= */}

        <section className="library-card">

          <div className="library-header">

            <div>

              <h2>
                📚 Thư viện giáo án
              </h2>

              <p>
                Đã lưu{' '}
                {danhSachGiaoAn.length}{' '}
                giáo án
              </p>

            </div>

            <button
              type="button"
              className="new-button"
              onClick={taoMoi}
            >
              ＋ TẠO MỚI
            </button>

          </div>

          {danhSachGiaoAn.length ===
          0 ? (

            <div className="empty-library">
              Chưa có giáo án nào
              được lưu.
            </div>

          ) : (

            <div className="lesson-list">

              {danhSachGiaoAn.map(
                (item) => (

                  <div
                    className="saved-lesson"
                    key={item.id}
                  >

                    <div className="saved-content">

                      <h3>
                        {item.tenBai}
                      </h3>

                      <p>
                        {item.monHoc}
                        {' • '}
                        {item.khoiLop}
                        {' • '}
                        {item.soTiet}
                        {' tiết'}
                      </p>

                      <small>
                        Cập nhật:{' '}
                        {hienThiNgay(
                          item.updatedAt
                        )}
                      </small>

                    </div>

                    <div className="saved-actions">

                      <button
                        type="button"
                        className="open-saved-button"
                        onClick={() =>
                          moGiaoAn(item)
                        }
                      >
                        MỞ
                      </button>

                      <button
                        type="button"
                        className="delete-saved-button"
                        onClick={() =>
                          xoaGiaoAn(
                            item.id
                          )
                        }
                      >
                        XÓA
                      </button>

                    </div>

                  </div>
                )
              )}

            </div>

          )}

        </section>

        {/* ============================================= */}
        {/* FORM */}
        {/* ============================================= */}

        <section className="card">

          <div className="form-title-row">

            <h2>
              {currentId
                ? 'Chỉnh sửa giáo án'
                : 'Thông tin bài dạy'}
            </h2>

            {currentId && (

              <span className="editing-badge">
                ĐANG CHỈNH SỬA
              </span>

            )}

          </div>

          <div className="form-group">

            <label>
              Môn học
            </label>

            <select
              value={monHoc}
              onChange={(e) =>
                setMonHoc(
                  e.target.value
                )
              }
            >

              <option>
                Công nghệ
              </option>

              <option>
                Tin học
              </option>

            </select>

          </div>

          <div className="form-group">

            <label>
              Khối lớp
            </label>

            <select
              value={khoiLop}
              onChange={(e) =>
                setKhoiLop(
                  e.target.value
                )
              }
            >

              <option>Lớp 6</option>
              <option>Lớp 7</option>
              <option>Lớp 8</option>
              <option>Lớp 9</option>

            </select>

          </div>

          <div className="form-group">

            <label>
              Tên bài học
            </label>

            <input
              type="text"
              value={tenBai}
              onChange={(e) =>
                setTenBai(
                  e.target.value
                )
              }
              placeholder="Ví dụ: Bài 2. Hình chiếu vuông góc"
            />

          </div>

          <div className="form-group">

            <label>
              Số tiết
            </label>

            <input
              type="number"
              min="1"
              value={soTiet}
              onChange={(e) =>
                setSoTiet(
                  Number(
                    e.target.value
                  )
                )
              }
            />

          </div>

          <div className="form-group">

            <label>
              Yêu cầu cần đạt
            </label>

            <textarea
              rows={6}
              value={yeuCau}
              onChange={(e) =>
                setYeuCau(
                  e.target.value
                )
              }
              placeholder="Nhập yêu cầu cần đạt của bài học..."
            />

          </div>

          {/* =========================================== */}
          {/* TÙY CHỌN */}
          {/* =========================================== */}

          <div className="options">

            <label>

              <input
                type="checkbox"
                checked={nangLucSo}
                onChange={(e) =>
                  setNangLucSo(
                    e.target.checked
                  )
                }
              />

              Tích hợp năng lực số

            </label>

            <label>

              <input
                type="checkbox"
                checked={giaoDucAI}
                onChange={(e) =>
                  setGiaoDucAI(
                    e.target.checked
                  )
                }
              />

              Tích hợp giáo dục AI

            </label>

            <label>

              <input
                type="checkbox"
                checked={hoatDongNhom}
                onChange={(e) =>
                  setHoatDongNhom(
                    e.target.checked
                  )
                }
              />

              Hoạt động nhóm

            </label>

            <label>

              <input
                type="checkbox"
                checked={phieuHocTap}
                onChange={(e) =>
                  setPhieuHocTap(
                    e.target.checked
                  )
                }
              />

              Phiếu học tập

            </label>

          </div>

          {/* =========================================== */}
          {/* NHÁP */}
          {/* =========================================== */}

          <div className="draft-actions">

            <button
              type="button"
              className="draft-save-button"
              onClick={luuBanNhap}
            >
              💾 LƯU NHÁP
            </button>

            <button
              type="button"
              className="draft-open-button"
              onClick={moBanNhap}
              disabled={!coBanNhap}
            >
              📂 MỞ NHÁP
            </button>

          </div>

          {/* =========================================== */}
          {/* NÚT CHÍNH */}
          {/* =========================================== */}

          <div className="main-actions">

            <button
              type="button"
              className="create-button"
              onClick={taoGiaoAn}
            >
              TẠO GIÁO ÁN
            </button>

            <button
              type="button"
              className="save-library-button"
              onClick={luuGiaoAn}
            >
              {currentId
                ? '💾 CẬP NHẬT GIÁO ÁN'
                : '💾 LƯU GIÁO ÁN'}
            </button>

          </div>

          {coBanNhap && (

            <button
              type="button"
              className="remove-draft-button"
              onClick={xoaBanNhap}
            >
              Xóa bản nháp
            </button>

          )}

        </section>

        {/* ============================================= */}
        {/* GIÁO ÁN */}
        {/* ============================================= */}

        {daTao && (

          <section
            className="lesson-card"
            id="giao-an"
          >

            <div className="lesson-title">

              <h2>
                KẾ HOẠCH BÀI DẠY
              </h2>

              <h3>
                {tenBai}
              </h3>

            </div>

            <div className="lesson-info">

              <p>
                <strong>
                  Môn:
                </strong>{' '}
                {monHoc}
              </p>

              <p>
                <strong>
                  Khối:
                </strong>{' '}
                {khoiLop}
              </p>

              <p>
                <strong>
                  Thời lượng:
                </strong>{' '}
                {soTiet} tiết
              </p>

            </div>

            <p className="edit-note">
              ✏️ Các ô bên dưới có thể
              chỉnh sửa trực tiếp.
            </p>

            {/* ========================================= */}
            {/* I */}
            {/* ========================================= */}

            <h3>
              I. MỤC TIÊU
            </h3>

            <h4>
              1. Yêu cầu cần đạt
            </h4>

            <textarea
              className="lesson-editor"
              rows={6}
              value={yeuCau}
              onChange={(e) =>
                setYeuCau(
                  e.target.value
                )
              }
            />

            <h4>
              2. Năng lực
            </h4>

            <textarea
              className="lesson-editor"
              rows={5}
              value={nangLuc}
              onChange={(e) =>
                setNangLuc(
                  e.target.value
                )
              }
            />

            <h4>
              3. Phẩm chất
            </h4>

            <textarea
              className="lesson-editor"
              rows={4}
              value={phamChat}
              onChange={(e) =>
                setPhamChat(
                  e.target.value
                )
              }
            />

            {/* ========================================= */}
            {/* II */}
            {/* ========================================= */}

            <h3>
              II. THIẾT BỊ DẠY HỌC
              VÀ HỌC LIỆU
            </h3>

            <textarea
              className="lesson-editor"
              rows={4}
              value={thietBi}
              onChange={(e) =>
                setThietBi(
                  e.target.value
                )
              }
            />

            {/* ========================================= */}
            {/* III */}
            {/* ========================================= */}

            <h3>
              III. TIẾN TRÌNH DẠY HỌC
            </h3>

            <div className="activity-editor">

              <h4>
                1. Hoạt động khởi động
              </h4>

              <textarea
                className="lesson-editor"
                rows={5}
                value={khoiDong}
                onChange={(e) =>
                  setKhoiDong(
                    e.target.value
                  )
                }
              />

            </div>

            <div className="activity-editor">

              <h4>
                2. Hoạt động hình thành
                kiến thức
              </h4>

              <textarea
                className="lesson-editor"
                rows={7}
                value={
                  hinhThanhKienThuc
                }
                onChange={(e) =>
                  setHinhThanhKienThuc(
                    e.target.value
                  )
                }
              />

            </div>

            <div className="activity-editor">

              <h4>
                3. Hoạt động luyện tập
              </h4>

              <textarea
                className="lesson-editor"
                rows={5}
                value={luyenTap}
                onChange={(e) =>
                  setLuyenTap(
                    e.target.value
                  )
                }
              />

            </div>

            <div className="activity-editor">

              <h4>
                4. Hoạt động vận dụng
              </h4>

              <textarea
                className="lesson-editor"
                rows={5}
                value={vanDung}
                onChange={(e) =>
                  setVanDung(
                    e.target.value
                  )
                }
              />

            </div>

            {/* ========================================= */}
            {/* IV */}
            {/* ========================================= */}

            <h3>
              IV. ĐÁNH GIÁ
            </h3>

            <textarea
              className="lesson-editor"
              rows={5}
              value={danhGia}
              onChange={(e) =>
                setDanhGia(
                  e.target.value
                )
              }
            />

            {/* ========================================= */}
            {/* CÁC NÚT */}
            {/* ========================================= */}

            <div className="lesson-actions">

              <button
                type="button"
                className="save-library-button"
                onClick={luuGiaoAn}
              >
                {currentId
                  ? '💾 CẬP NHẬT'
                  : '💾 LƯU GIÁO ÁN'}
              </button>

              <button
                type="button"
                className="word-button"
                onClick={xuatWord}
              >
                📄 XUẤT WORD
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: 'smooth',
                  })
                }
              >
                ↑ SỬA THÔNG TIN
              </button>

              <button
                type="button"
                className="new-outline-button"
                onClick={taoMoi}
              >
                ＋ GIÁO ÁN MỚI
              </button>

            </div>

          </section>

        )}

      </main>
    </div>
  )
}

export default App