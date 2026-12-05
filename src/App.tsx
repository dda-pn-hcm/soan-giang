import { useEffect, useState } from 'react'
import {
  FunctionsHttpError,
} from '@supabase/supabase-js'
import type {
  Session,
} from '@supabase/supabase-js'

import {
  AlignmentType,
  Document,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx'

import { supabase } from './supabase'
import './App.css'

const DRAFT_KEY =
  'soan-giang-ban-nhap-v5'

type ActivityData = {
  mucTieu: string
  noiDung: string
  sanPham: string
  toChuc: string
}

type GeneratedLessonPlan = {
  nangLuc: string
  phamChat: string
  thietBi: string

  khoiDongData: ActivityData
  hinhThanhKienThucData: ActivityData
  luyenTapData: ActivityData
  vanDungData: ActivityData

  danhGia: string
}

type GiaoAn = {
  id: string
  updatedAt: string

  truong: string
  toChuyenMon: string
  giaoVien: string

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

  khoiDongData: ActivityData
  hinhThanhKienThucData: ActivityData
  luyenTapData: ActivityData
  vanDungData: ActivityData

  danhGia: string
  daTao: boolean
}

function emptyActivity(): ActivityData {
  return {
    mucTieu: '',
    noiDung: '',
    sanPham: '',
    toChuc: '',
  }
}

type ActivityEditorProps = {
  title: string
  data: ActivityData
  onChange: (value: ActivityData) => void
}

function ActivityEditor({
  title,
  data,
  onChange,
}: ActivityEditorProps) {
  return (
    <div className="activity-editor">
      <h4>{title}</h4>

      <label>Mục tiêu</label>

      <textarea
        className="lesson-editor"
        rows={3}
        value={data.mucTieu}
        onChange={(e) =>
          onChange({
            ...data,
            mucTieu: e.target.value,
          })
        }
      />

      <label>Nội dung</label>

      <textarea
        className="lesson-editor"
        rows={4}
        value={data.noiDung}
        onChange={(e) =>
          onChange({
            ...data,
            noiDung: e.target.value,
          })
        }
      />

      <label>Sản phẩm</label>

      <textarea
        className="lesson-editor"
        rows={3}
        value={data.sanPham}
        onChange={(e) =>
          onChange({
            ...data,
            sanPham: e.target.value,
          })
        }
      />

      <label>Tổ chức thực hiện</label>

      <textarea
        className="lesson-editor"
        rows={8}
        value={data.toChuc}
        onChange={(e) =>
          onChange({
            ...data,
            toChuc: e.target.value,
          })
        }
      />
    </div>
  )
}

function App() {
  // =====================================================
  // TÀI KHOẢN SUPABASE
  // =====================================================

  const [session, setSession] =
    useState<Session | null>(null)

  const [dangKhoiDong, setDangKhoiDong] =
    useState(true)

  const [email, setEmail] =
    useState('')

  const [matKhau, setMatKhau] =
    useState('')

  const [dangXuLyAuth, setDangXuLyAuth] =
    useState(false)

  // =====================================================
  // THÔNG TIN GIÁO VIÊN
  // =====================================================

  const [truong, setTruong] =
    useState('')

  const [toChuyenMon, setToChuyenMon] =
    useState('')

  const [giaoVien, setGiaoVien] =
    useState('')

  // =====================================================
  // THÔNG TIN BÀI HỌC
  // =====================================================

  const [monHoc, setMonHoc] =
    useState('Công nghệ')

  const [khoiLop, setKhoiLop] =
    useState('Lớp 6')

  const [tenBai, setTenBai] =
    useState('')

  const [soTiet, setSoTiet] =
    useState(1)

  const [yeuCau, setYeuCau] =
    useState('')

  // =====================================================
  // TÙY CHỌN
  // =====================================================

  const [nangLucSo, setNangLucSo] =
    useState(false)

  const [giaoDucAI, setGiaoDucAI] =
    useState(false)

  const [
    hoatDongNhom,
    setHoatDongNhom,
  ] = useState(false)

  const [
    phieuHocTap,
    setPhieuHocTap,
  ] = useState(false)

  // =====================================================
  // NỘI DUNG GIÁO ÁN
  // =====================================================

  const [nangLuc, setNangLuc] =
    useState('')

  const [phamChat, setPhamChat] =
    useState('')

  const [thietBi, setThietBi] =
    useState('')

  const [danhGia, setDanhGia] =
    useState('')

  const [
    khoiDongData,
    setKhoiDongData,
  ] = useState<ActivityData>(
    emptyActivity()
  )

  const [
    hinhThanhKienThucData,
    setHinhThanhKienThucData,
  ] = useState<ActivityData>(
    emptyActivity()
  )

  const [
    luyenTapData,
    setLuyenTapData,
  ] = useState<ActivityData>(
    emptyActivity()
  )

  const [
    vanDungData,
    setVanDungData,
  ] = useState<ActivityData>(
    emptyActivity()
  )

  // =====================================================
  // TRẠNG THÁI
  // =====================================================

  const [daTao, setDaTao] =
    useState(false)

  const [
    dangTaoAI,
    setDangTaoAI,
  ] = useState(false)

  const [
    coBanNhap,
    setCoBanNhap,
  ] = useState(false)

  const [
    currentId,
    setCurrentId,
  ] = useState<string | null>(
    null
  )

  const [
    danhSachGiaoAn,
    setDanhSachGiaoAn,
  ] = useState<GiaoAn[]>([])

  const [
    dangTaiThuVien,
    setDangTaiThuVien,
  ] = useState(false)

  // =====================================================
  // AUTH
  // =====================================================

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => {
        setSession(data.session)
        setDangKhoiDong(false)
      })

    const {
      data: {
        subscription,
      },
    } =
      supabase.auth
        .onAuthStateChange(
          (_event, newSession) => {
            setSession(newSession)
            setDangKhoiDong(false)
          }
        )

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    setCoBanNhap(
      Boolean(
        localStorage.getItem(
          DRAFT_KEY
        )
      )
    )
  }, [])

  useEffect(() => {
    if (session?.user.id) {
      taiThuVien()
    } else {
      setDanhSachGiaoAn([])
    }
  }, [session?.user.id])

  // =====================================================
  // ĐĂNG KÝ
  // =====================================================

  async function dangKy() {
    if (
      !email.trim() ||
      !matKhau
    ) {
      alert(
        'Vui lòng nhập email và mật khẩu.'
      )
      return
    }

    if (matKhau.length < 6) {
      alert(
        'Mật khẩu phải có ít nhất 6 ký tự.'
      )
      return
    }

    setDangXuLyAuth(true)

    const {
      data,
      error,
    } =
      await supabase.auth
        .signUp({
          email:
            email.trim(),

          password:
            matKhau,
        })

    setDangXuLyAuth(false)

    if (error) {
      alert(
        'Đăng ký không thành công: ' +
          error.message
      )
      return
    }

    setMatKhau('')

    if (data.session) {
      alert(
        'Đăng ký thành công.'
      )
    } else {
      alert(
        'Đăng ký thành công. Hãy kiểm tra email để xác nhận tài khoản.'
      )
    }
  }

  // =====================================================
  // ĐĂNG NHẬP
  // =====================================================

  async function dangNhap() {
    if (
      !email.trim() ||
      !matKhau
    ) {
      alert(
        'Vui lòng nhập email và mật khẩu.'
      )
      return
    }

    setDangXuLyAuth(true)

    const { error } =
      await supabase.auth
        .signInWithPassword({
          email:
            email.trim(),

          password:
            matKhau,
        })

    setDangXuLyAuth(false)

    if (error) {
      alert(
        'Đăng nhập không thành công: ' +
          error.message
      )
      return
    }

    setMatKhau('')
  }

  async function dangXuat() {
    await supabase.auth
      .signOut()

    resetForm()
  }

  // =====================================================
  // TẠO GIÁO ÁN BẰNG GEMINI AI
  // =====================================================

  async function taoGiaoAnBangAI() {
    if (!session) {
      alert(
        'Bạn cần đăng nhập trước khi sử dụng AI.'
      )
      return
    }

    if (!tenBai.trim()) {
      alert(
        'Vui lòng nhập tên bài học.'
      )
      return
    }

    if (!yeuCau.trim()) {
      alert(
        'Vui lòng nhập yêu cầu cần đạt.'
      )
      return
    }

    if (
      !soTiet ||
      soTiet < 1
    ) {
      alert(
        'Số tiết phải từ 1 trở lên.'
      )
      return
    }

    setDangTaoAI(true)

    try {
      const {
        data,
        error,
      } =
        await supabase
          .functions
          .invoke(
            'generate-lesson-plan',
            {
              body: {
                monHoc,
                khoiLop,
                tenBai,
                soTiet,
                yeuCau,

                nangLucSo,
                giaoDucAI,
                hoatDongNhom,
                phieuHocTap,
              },
            }
          )

      if (error) {
        let message =
          error.message

        if (
          error instanceof
          FunctionsHttpError
        ) {
          try {
            const errorBody =
              await error
                .context
                .json()

            if (
              errorBody?.detail
            ) {
              message =
                `${
                  errorBody.error ??
                  'Lỗi Gemini'
                }: ` +
                errorBody.detail
            } else if (
              errorBody?.error
            ) {
              message =
                errorBody.error
            } else if (
              errorBody?.message
            ) {
              message =
                errorBody.message
            }
          } catch {
            // Giữ message mặc định
          }
        }

        alert(
          'AI chưa tạo được giáo án.\n\n' +
            message
        )

        return
      }

      if (
        !data ||
        data.success !== true ||
        !data.lessonPlan
      ) {
        alert(
          'AI chưa trả về giáo án hợp lệ.'
        )

        return
      }

      const plan =
        data.lessonPlan as
          GeneratedLessonPlan

      setNangLuc(
        plan.nangLuc ?? ''
      )

      setPhamChat(
        plan.phamChat ?? ''
      )

      setThietBi(
        plan.thietBi ?? ''
      )

      setKhoiDongData(
        plan.khoiDongData ??
          emptyActivity()
      )

      setHinhThanhKienThucData(
        plan
          .hinhThanhKienThucData ??
          emptyActivity()
      )

      setLuyenTapData(
        plan.luyenTapData ??
          emptyActivity()
      )

      setVanDungData(
        plan.vanDungData ??
          emptyActivity()
      )

      setDanhGia(
        plan.danhGia ?? ''
      )

      setDaTao(true)

      setTimeout(() => {
        document
          .getElementById(
            'giao-an'
          )
          ?.scrollIntoView({
            behavior:
              'smooth',
          })
      }, 100)
    } catch (error) {
      console.error(error)

      alert(
        'Có lỗi khi kết nối AI.'
      )
    } finally {
      setDangTaoAI(false)
    }
  }

  // =====================================================
  // DỮ LIỆU GIÁO ÁN
  // =====================================================

  function layDuLieu(
    id = ''
  ): GiaoAn {
    return {
      id,

      updatedAt:
        new Date()
          .toISOString(),

      truong,
      toChuyenMon,
      giaoVien,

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

      khoiDongData,
      hinhThanhKienThucData,
      luyenTapData,
      vanDungData,

      danhGia,
      daTao,
    }
  }

  function napDuLieu(
    data: GiaoAn
  ) {
    setCurrentId(
      data.id || null
    )

    setTruong(
      data.truong ?? ''
    )

    setToChuyenMon(
      data.toChuyenMon ?? ''
    )

    setGiaoVien(
      data.giaoVien ?? ''
    )

    setMonHoc(
      data.monHoc ??
        'Công nghệ'
    )

    setKhoiLop(
      data.khoiLop ??
        'Lớp 6'
    )

    setTenBai(
      data.tenBai ?? ''
    )

    setSoTiet(
      data.soTiet ?? 1
    )

    setYeuCau(
      data.yeuCau ?? ''
    )

    setNangLucSo(
      data.nangLucSo ??
        false
    )

    setGiaoDucAI(
      data.giaoDucAI ??
        false
    )

    setHoatDongNhom(
      data.hoatDongNhom ??
        false
    )

    setPhieuHocTap(
      data.phieuHocTap ??
        false
    )

    setNangLuc(
      data.nangLuc ?? ''
    )

    setPhamChat(
      data.phamChat ?? ''
    )

    setThietBi(
      data.thietBi ?? ''
    )

    setKhoiDongData(
      data.khoiDongData ??
        emptyActivity()
    )

    setHinhThanhKienThucData(
      data
        .hinhThanhKienThucData ??
        emptyActivity()
    )

    setLuyenTapData(
      data.luyenTapData ??
        emptyActivity()
    )

    setVanDungData(
      data.vanDungData ??
        emptyActivity()
    )

    setDanhGia(
      data.danhGia ?? ''
    )

    setDaTao(
      data.daTao ??
        false
    )
  }

  // =====================================================
  // TẢI THƯ VIỆN SUPABASE
  // =====================================================

  async function taiThuVien() {
    if (!session) return

    setDangTaiThuVien(true)

    const {
      data,
      error,
    } =
      await supabase
        .from(
          'lesson_plans'
        )
        .select(
          'id, updated_at, lesson_data'
        )
        .order(
          'updated_at',
          {
            ascending:
              false,
          }
        )

    setDangTaiThuVien(false)

    if (error) {
      alert(
        'Không tải được thư viện: ' +
          error.message
      )

      return
    }

    const list: GiaoAn[] =
      (data ?? []).map(
        (row) => {
          const lesson =
            row.lesson_data as
              GiaoAn

          return {
            ...lesson,

            id:
              row.id,

            updatedAt:
              row.updated_at,
          }
        }
      )

    setDanhSachGiaoAn(
      list
    )
  }

  // =====================================================
  // LƯU/CẬP NHẬT CLOUD
  // =====================================================

  async function luuLenMay() {
    if (!session) {
      alert(
        'Bạn chưa đăng nhập.'
      )
      return
    }

    if (!tenBai.trim()) {
      alert(
        'Vui lòng nhập tên bài học.'
      )
      return
    }

    if (!yeuCau.trim()) {
      alert(
        'Vui lòng nhập yêu cầu cần đạt.'
      )
      return
    }

    const now =
      new Date()
        .toISOString()

    if (currentId) {
      const lesson =
        layDuLieu(
          currentId
        )

      lesson.updatedAt =
        now

      const {
        error,
      } =
        await supabase
          .from(
            'lesson_plans'
          )
          .update({
            title:
              tenBai,

            subject:
              monHoc,

            grade:
              khoiLop,

            lesson_count:
              soTiet,

            lesson_data:
              lesson,

            updated_at:
              now,
          })
          .eq(
            'id',
            currentId
          )

      if (error) {
        alert(
          'Không cập nhật được giáo án: ' +
            error.message
        )

        return
      }

      alert(
        'Đã cập nhật giáo án trên mây.'
      )
    } else {
      const lesson =
        layDuLieu()

      lesson.updatedAt =
        now

      const {
        data,
        error,
      } =
        await supabase
          .from(
            'lesson_plans'
          )
          .insert({
            user_id:
              session.user.id,

            title:
              tenBai,

            subject:
              monHoc,

            grade:
              khoiLop,

            lesson_count:
              soTiet,

            lesson_data:
              lesson,

            updated_at:
              now,
          })
          .select(
            'id'
          )
          .single()

      if (error) {
        alert(
          'Không lưu được giáo án: ' +
            error.message
        )

        return
      }

      setCurrentId(
        data.id
      )

      alert(
        'Đã lưu giáo án lên Supabase.'
      )
    }

    await taiThuVien()
  }

  // =====================================================
  // XÓA GIÁO ÁN
  // =====================================================

  async function xoaGiaoAn(
    id: string
  ) {
    const lesson =
      danhSachGiaoAn.find(
        (item) =>
          item.id === id
      )

    const dongY =
      window.confirm(
        `Bạn có chắc muốn xóa "${
          lesson?.tenBai ??
          'giáo án này'
        }"?`
      )

    if (!dongY) return

    const { error } =
      await supabase
        .from(
          'lesson_plans'
        )
        .delete()
        .eq('id', id)

    if (error) {
      alert(
        'Không xóa được giáo án: ' +
          error.message
      )

      return
    }

    if (
      currentId === id
    ) {
      resetForm()
    }

    await taiThuVien()
  }

  // =====================================================
  // BẢN NHÁP LOCAL
  // =====================================================

  function luuBanNhap() {
    localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify(
        layDuLieu(
          currentId ?? ''
        )
      )
    )

    setCoBanNhap(true)

    alert(
      'Đã lưu bản nháp trên máy.'
    )
  }

  function moBanNhap() {
    const raw =
      localStorage.getItem(
        DRAFT_KEY
      )

    if (!raw) {
      alert(
        'Chưa có bản nháp.'
      )
      return
    }

    try {
      napDuLieu(
        JSON.parse(raw)
      )

      alert(
        'Đã mở bản nháp.'
      )
    } catch {
      alert(
        'Không đọc được bản nháp.'
      )
    }
  }

  function xoaBanNhap() {
    if (
      !window.confirm(
        'Bạn có chắc muốn xóa bản nháp trên máy?'
      )
    ) {
      return
    }

    localStorage.removeItem(
      DRAFT_KEY
    )

    setCoBanNhap(false)

    alert(
      'Đã xóa bản nháp.'
    )
  }

  // =====================================================
  // TẠO MỚI
  // =====================================================

  function resetForm() {
    setCurrentId(null)

    setTruong('')
    setToChuyenMon('')
    setGiaoVien('')

    setMonHoc(
      'Công nghệ'
    )

    setKhoiLop(
      'Lớp 6'
    )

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
    setDanhGia('')

    setKhoiDongData(
      emptyActivity()
    )

    setHinhThanhKienThucData(
      emptyActivity()
    )

    setLuyenTapData(
      emptyActivity()
    )

    setVanDungData(
      emptyActivity()
    )

    setDaTao(false)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  function taoMoi() {
    if (
      (
        tenBai ||
        yeuCau ||
        daTao
      ) &&
      !window.confirm(
        'Tạo giáo án mới? Nội dung chưa lưu có thể bị mất.'
      )
    ) {
      return
    }

    resetForm()
  }

  // =====================================================
  // WORD
  // =====================================================

  function wordParagraphs(
    text: string
  ): Paragraph[] {
    const lines =
      text
        ? text.split('\n')
        : ['']

    return lines.map(
      (line) =>
        new Paragraph({
          alignment:
            AlignmentType
              .JUSTIFIED,

          spacing: {
            after: 100,
            line: 360,
          },

          children: [
            new TextRun({
              text: line,

              font:
                'Times New Roman',

              size: 26,
            }),
          ],
        })
    )
  }

  function heading(
    text: string
  ) {
    return new Paragraph({
      spacing: {
        before: 180,
        after: 100,
      },

      children: [
        new TextRun({
          text,
          bold: true,

          font:
            'Times New Roman',

          size: 26,
        }),
      ],
    })
  }

  function row(
    label: string,
    value: string
  ) {
    return new TableRow({
      children: [
        new TableCell({
          width: {
            size: 1800,
            type:
              WidthType.DXA,
          },

          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: label,

                  bold: true,

                  font:
                    'Times New Roman',

                  size: 26,
                }),
              ],
            }),
          ],
        }),

        new TableCell({
          width: {
            size: 7270,
            type:
              WidthType.DXA,
          },

          children:
            wordParagraphs(
              value
            ),
        }),
      ],
    })
  }

  function activityTable(
    data: ActivityData
  ) {
    return new Table({
      width: {
        size: 9070,
        type:
          WidthType.DXA,
      },

      columnWidths: [
        1800,
        7270,
      ],

      rows: [
        row(
          'Mục tiêu',
          data.mucTieu
        ),

        row(
          'Nội dung',
          data.noiDung
        ),

        row(
          'Sản phẩm',
          data.sanPham
        ),

        row(
          'Tổ chức thực hiện',
          data.toChuc
        ),
      ],
    })
  }

  async function xuatWord() {
    if (!daTao) {
      alert(
        'Vui lòng tạo giáo án trước.'
      )
      return
    }

    const children:
      (
        | Paragraph
        | Table
      )[] = [
      new Paragraph({
        children: [
          new TextRun({
            text:
              `TRƯỜNG: ${truong}`,

            bold: true,

            font:
              'Times New Roman',

            size: 26,
          }),
        ],
      }),

      new Paragraph({
        children: [
          new TextRun({
            text:
              `TỔ CHUYÊN MÔN: ${toChuyenMon}`,

            bold: true,

            font:
              'Times New Roman',

            size: 26,
          }),
        ],
      }),

      new Paragraph({
        spacing: {
          after: 250,
        },

        children: [
          new TextRun({
            text:
              `GIÁO VIÊN: ${giaoVien}`,

            bold: true,

            font:
              'Times New Roman',

            size: 26,
          }),
        ],
      }),

      new Paragraph({
        alignment:
          AlignmentType.CENTER,

        children: [
          new TextRun({
            text:
              'KẾ HOẠCH BÀI DẠY',

            bold: true,

            font:
              'Times New Roman',

            size: 28,
          }),
        ],
      }),

      new Paragraph({
        alignment:
          AlignmentType.CENTER,

        spacing: {
          after: 100,
        },

        children: [
          new TextRun({
            text: tenBai,

            bold: true,

            font:
              'Times New Roman',

            size: 28,
          }),
        ],
      }),

      new Paragraph({
        alignment:
          AlignmentType.CENTER,

        spacing: {
          after: 200,
        },

        children: [
          new TextRun({
            text:
              `Môn: ${monHoc} - ${khoiLop} - ${soTiet} tiết`,

            font:
              'Times New Roman',

            size: 26,
          }),
        ],
      }),

      heading(
        'I. MỤC TIÊU'
      ),

      heading(
        '1. Yêu cầu cần đạt'
      ),

      ...wordParagraphs(
        yeuCau
      ),

      heading(
        '2. Năng lực'
      ),

      ...wordParagraphs(
        nangLuc
      ),

      heading(
        '3. Phẩm chất'
      ),

      ...wordParagraphs(
        phamChat
      ),

      heading(
        'II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU'
      ),

      ...wordParagraphs(
        thietBi
      ),

      heading(
        'III. TIẾN TRÌNH DẠY HỌC'
      ),

      heading(
        '1. Hoạt động 1: Khởi động'
      ),

      activityTable(
        khoiDongData
      ),

      heading(
        '2. Hoạt động 2: Hình thành kiến thức mới'
      ),

      activityTable(
        hinhThanhKienThucData
      ),

      heading(
        '3. Hoạt động 3: Luyện tập'
      ),

      activityTable(
        luyenTapData
      ),

      heading(
        '4. Hoạt động 4: Vận dụng'
      ),

      activityTable(
        vanDungData
      ),

      heading(
        'IV. KIỂM TRA, ĐÁNH GIÁ'
      ),

      ...wordParagraphs(
        danhGia
      ),
    ]

    const doc =
      new Document({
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

            children,
          },
        ],
      })

    const blob =
      await Packer.toBlob(
        doc
      )

    const url =
      URL.createObjectURL(
        blob
      )

    const link =
      document.createElement(
        'a'
      )

    const safeName =
      tenBai
        .replace(
          /[<>:"/\\|?*]/g,
          ''
        )
        .replace(
          /\s+/g,
          '_'
        ) ||
      'Giao_an'

    link.href = url

    link.download =
      `Giao_an_${safeName}.docx`

    document.body
      .appendChild(link)

    link.click()

    document.body
      .removeChild(link)

    URL.revokeObjectURL(
      url
    )
  }

  // =====================================================
  // LOADING
  // =====================================================

  if (dangKhoiDong) {
    return (
      <div className="loading-screen">
        Đang khởi động SOẠN GIẢNG...
      </div>
    )
  }

  // =====================================================
  // LOGIN
  // =====================================================

  if (!session) {
    return (
      <div className="app">

        <header className="header">

          <h1>SOẠN GIẢNG</h1>

          <p>
            Ứng dụng hỗ trợ giáo viên xây dựng kế hoạch bài dạy
          </p>

        </header>

        <main className="auth-container">

          <section className="auth-card">

            <div className="auth-icon">
              ☁️
            </div>

            <h2>
              Đăng nhập
            </h2>

            <p className="auth-description">
              Đăng nhập để lưu và đồng bộ giáo án trên nhiều thiết bị.
            </p>

            <div className="form-group">

              <label>
                Email
              </label>

              <input
                type="email"

                value={email}

                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }

                placeholder="email@example.com"
              />

            </div>

            <div className="form-group">

              <label>
                Mật khẩu
              </label>

              <input
                type="password"

                value={matKhau}

                onChange={(e) =>
                  setMatKhau(
                    e.target.value
                  )
                }

                placeholder="Nhập mật khẩu"
              />

            </div>

            <button
              className="login-button"

              onClick={
                dangNhap
              }

              disabled={
                dangXuLyAuth
              }
            >
              ĐĂNG NHẬP
            </button>

            <button
              className="register-button"

              onClick={
                dangKy
              }

              disabled={
                dangXuLyAuth
              }
            >
              ĐĂNG KÝ TÀI KHOẢN
            </button>

          </section>

        </main>

      </div>
    )
  }

  // =====================================================
  // APP
  // =====================================================

  return (
    <div className="app">

      <header className="header app-header">

        <div>

          <h1>
            SOẠN GIẢNG
          </h1>

          <p>
            Ứng dụng hỗ trợ giáo viên xây dựng kế hoạch bài dạy
          </p>

        </div>

        <div className="account-box">

          <span>
            ☁️ {session.user.email}
          </span>

          <button
            onClick={
              dangXuat
            }
          >
            Đăng xuất
          </button>

        </div>

      </header>

      <main className="container">

        <div className="cloud-status">

          ☁️{' '}

          <strong>
            Supabase đã kết nối
          </strong>

          {' • '}

          Gemini AI sẵn sàng

        </div>

        {/* ================================================= */}
        {/* THƯ VIỆN */}
        {/* ================================================= */}

        <section className="library-card">

          <div className="library-header">

            <div>

              <h2>
                ☁️ Thư viện giáo án
              </h2>

              <p>
                {dangTaiThuVien
                  ? 'Đang tải...'
                  : `${danhSachGiaoAn.length} giáo án trên mây`}
              </p>

            </div>

            <div className="library-top-actions">

              <button
                className="refresh-button"

                onClick={
                  taiThuVien
                }
              >
                ↻ LÀM MỚI
              </button>

              <button
                className="new-button"

                onClick={
                  taoMoi
                }
              >
                ＋ TẠO MỚI
              </button>

            </div>

          </div>

          {danhSachGiaoAn.length ===
          0 ? (

            <div className="empty-library">
              Chưa có giáo án nào trên tài khoản này.
            </div>

          ) : (

            <div className="lesson-list">

              {danhSachGiaoAn.map(
                (item) => (

                  <div
                    className="saved-lesson"

                    key={
                      item.id
                    }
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
                        {new Date(
                          item.updatedAt
                        ).toLocaleString(
                          'vi-VN'
                        )}
                      </small>

                    </div>

                    <div className="saved-actions">

                      <button
                        className="open-saved-button"

                        onClick={() =>
                          napDuLieu(
                            item
                          )
                        }
                      >
                        MỞ
                      </button>

                      <button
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

        {/* ================================================= */}
        {/* FORM */}
        {/* ================================================= */}

        <section className="card">

          <h2>
            {currentId
              ? 'Chỉnh sửa giáo án'
              : 'Thông tin bài dạy'}
          </h2>

          <h3 className="form-section-title">
            Thông tin giáo viên
          </h3>

          <div className="identity-grid">

            <div className="form-group">

              <label>
                Trường
              </label>

              <input
                value={truong}

                onChange={(e) =>
                  setTruong(
                    e.target.value
                  )
                }

                placeholder="Tên trường"
              />

            </div>

            <div className="form-group">

              <label>
                Tổ chuyên môn
              </label>

              <input
                value={
                  toChuyenMon
                }

                onChange={(e) =>
                  setToChuyenMon(
                    e.target.value
                  )
                }

                placeholder="Tổ chuyên môn"
              />

            </div>

            <div className="form-group">

              <label>
                Giáo viên
              </label>

              <input
                value={
                  giaoVien
                }

                onChange={(e) =>
                  setGiaoVien(
                    e.target.value
                  )
                }

                placeholder="Họ tên giáo viên"
              />

            </div>

          </div>

          <h3 className="form-section-title">
            Thông tin bài học
          </h3>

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
              value={
                khoiLop
              }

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
              value={
                tenBai
              }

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

              value={
                soTiet
              }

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
              rows={7}

              value={
                yeuCau
              }

              onChange={(e) =>
                setYeuCau(
                  e.target.value
                )
              }

              placeholder="Nhập yêu cầu cần đạt..."
            />

          </div>

          <div className="options">

            <label>

              <input
                type="checkbox"

                checked={
                  nangLucSo
                }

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

                checked={
                  giaoDucAI
                }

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

                checked={
                  hoatDongNhom
                }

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

                checked={
                  phieuHocTap
                }

                onChange={(e) =>
                  setPhieuHocTap(
                    e.target.checked
                  )
                }
              />

              Phiếu học tập

            </label>

          </div>

          <div className="draft-actions">

            <button
              className="draft-save-button"

              onClick={
                luuBanNhap
              }
            >
              💾 LƯU NHÁP TRÊN MÁY
            </button>

            <button
              className="draft-open-button"

              onClick={
                moBanNhap
              }

              disabled={
                !coBanNhap
              }
            >
              📂 MỞ NHÁP
            </button>

          </div>

          <div className="main-actions">

            <button
              className="create-button"

              onClick={
                taoGiaoAnBangAI
              }

              disabled={
                dangTaoAI
              }
            >
              {dangTaoAI
                ? '✨ GEMINI ĐANG SOẠN GIÁO ÁN...'
                : '✨ TẠO GIÁO ÁN BẰNG AI'}
            </button>

            <button
              className="save-library-button"

              onClick={
                luuLenMay
              }
            >
              {currentId
                ? '☁️ CẬP NHẬT TRÊN MÂY'
                : '☁️ LƯU LÊN MÂY'}
            </button>

          </div>

          {coBanNhap && (

            <button
              className="remove-draft-button"

              onClick={
                xoaBanNhap
              }
            >
              Xóa bản nháp trên máy
            </button>

          )}

        </section>

        {/* ================================================= */}
        {/* GIÁO ÁN */}
        {/* ================================================= */}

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

            <h3>
              I. MỤC TIÊU
            </h3>

            <h4>
              1. Yêu cầu cần đạt
            </h4>

            <textarea
              className="lesson-editor"
              rows={7}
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
              rows={6}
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
              rows={5}
              value={phamChat}

              onChange={(e) =>
                setPhamChat(
                  e.target.value
                )
              }
            />

            <h3>
              II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU
            </h3>

            <textarea
              className="lesson-editor"
              rows={5}
              value={thietBi}

              onChange={(e) =>
                setThietBi(
                  e.target.value
                )
              }
            />

            <h3>
              III. TIẾN TRÌNH DẠY HỌC
            </h3>

            <ActivityEditor
              title="1. Hoạt động 1: Khởi động"

              data={
                khoiDongData
              }

              onChange={
                setKhoiDongData
              }
            />

            <ActivityEditor
              title="2. Hoạt động 2: Hình thành kiến thức mới"

              data={
                hinhThanhKienThucData
              }

              onChange={
                setHinhThanhKienThucData
              }
            />

            <ActivityEditor
              title="3. Hoạt động 3: Luyện tập"

              data={
                luyenTapData
              }

              onChange={
                setLuyenTapData
              }
            />

            <ActivityEditor
              title="4. Hoạt động 4: Vận dụng"

              data={
                vanDungData
              }

              onChange={
                setVanDungData
              }
            />

            <h3>
              IV. KIỂM TRA, ĐÁNH GIÁ
            </h3>

            <textarea
              className="lesson-editor"
              rows={6}
              value={danhGia}

              onChange={(e) =>
                setDanhGia(
                  e.target.value
                )
              }
            />

            <div className="lesson-actions">

              <button
                className="save-library-button"

                onClick={
                  luuLenMay
                }
              >
                ☁️ LƯU / CẬP NHẬT
              </button>

              <button
                className="word-button"

                onClick={
                  xuatWord
                }
              >
                📄 XUẤT WORD
              </button>

              <button
                className="new-outline-button"

                onClick={
                  taoMoi
                }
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