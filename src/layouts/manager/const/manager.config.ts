import type { NavSection } from "@/layouts/admin/constants/Nav.config";
import { FiCheckSquare, FiFileText, FiFlag } from "react-icons/fi";
import { MdDashboard, MdGrade, MdLibraryBooks } from "react-icons/md";
import { FaUser, FaWpforms } from "react-icons/fa";
import { HiDocumentReport } from "react-icons/hi";

export const managerNavItem: NavSection[] = [
//   {
//     title: 'Tổng quan',
//     items: [
//       { label: 'Dashboard', href: '/admin', icon: FiHome },
//       { label: 'Thống kê', href: '/admin/analytics', icon: FiBarChart2 },
//     ],
//   },
  {
    title: 'Quản lý',
    items: [
        { label: 'Dashboard', href: '/manager', icon: MdDashboard },
        { label: 'Đợt thi', href: '/manager/examination-session', icon: FiFlag },
        { label: 'Quản lý given file', href: '/manager/given-file', icon: FiFileText },
        { label: 'Quản lý tiêu chí', href: '/manager/failing-rubric', icon: FiCheckSquare },
        { label: 'Quản lý phiên chấm', href: '/manager/grading-session', icon: MdGrade },
        { label: 'Quản lý đơn', href: '/manager/application', icon: FaWpforms },
        { label: 'Quản lý giám khảo', href: '/manager/monitor', icon: FaUser },
        { label: 'Danh sách kết quả', href: '/manager/submissions', icon: MdLibraryBooks },
        { label: 'Báo cáo hiệu suất', href: '/manager/report', icon: HiDocumentReport },
    ],
  },
]