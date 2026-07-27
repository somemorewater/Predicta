import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'
import { Footer } from './Footer'
import { ToastContainer } from '@/components/common/Toast'
import { WalletModal } from '@/components/wallet/WalletModal'

export function Layout() {
  return (
    <>
      <Navbar />
      <Sidebar />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <Footer />
      <ToastContainer />
      <WalletModal />
    </>
  )
}
