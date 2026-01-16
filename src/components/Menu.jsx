import {
  FaChartLine,
  FaUserTie,
  FaUser,
  FaBell,
  FaTachometerAlt,
  FaGraduationCap,
  FaExchangeAlt,
  FaPrint,
  FaCog,
  FaCrown,
  FaBuilding,
  FaBook,
  FaFolder,
  FaBoxes,
  FaCalendarDay,
  FaFileAlt,
  FaInfoCircle,
  FaDollarSign,
  FaClipboardList,
  FaChartBar,
  FaUsers,
  FaListUl,
  FaMapMarkerAlt,
  FaUniversity,
  FaIndustry,
  FaMoneyBillAlt,
  FaBookReader,
  FaFilePdf,
  FaWarehouse,
  FaNewspaper,
  FaTimes,
  FaStar,
  FaUserGraduate,
  FaPenNib,
  FaPercentage,
  FaUserFriends,
  FaFolderOpen,
  FaTasks,
  FaFlag,
  FaMoneyCheckAlt,
  FaReceipt,
  FaCreditCard,
  FaLock,
  FaHistory,
  FaSignOutAlt,
  FaHandshake,
  FaDatabase,
  FaCalculator,
  FaUserShield,
  FaCodeBranch,
  FaCompressAlt,
  FaRecycle,
  FaFileInvoice,
  FaArrowRight,
  FaMerge,
  FaBalanceScale,
  FaFileSignature,
  FaShoppingCart,
  FaBoxOpen,
} from "react-icons/fa";

import MdHome from 'react-icons/md';




export const menuItems = [
  {
    title: "Home",
    icon: <MdHome />,

    path: "/home",
  },
  

  {
    title: "Masters",
    path: "/masters",
    icon: <FaGraduationCap />,

    submenus: [
      {
        title: "Accounts",
        path: "/masters/accounts",
        icon: <FaUsers />,
      },
      {
        title: "Account Group",
        path: "/masters/accountgroup",
        icon: <FaUsers />,
      },

      {
        title: "Main Group",
        path: "/masters/maingroup",
        icon: <FaUsers />,
      },

      {
        title: "Sub Account Group ",
        path: "/masters/subaccountgroup",
        icon: <FaUserFriends />,
      }]}
]