import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import AdminSidebar from '@/components/admin/AdminSidebar'

export const dynamic = 'force-dynamic'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'background.default' }}>
      <AdminSidebar />
      <Box
        component="main"
        sx={{
          flex: 1,
          minWidth: 0,
          ml: { md: '240px' },
          p: { xs: 2, md: 4 },
          minHeight: '100vh',
        }}
      >
        <Toolbar sx={{ display: { md: 'none' } }} />
        {children}
      </Box>
    </Box>
  )
}
