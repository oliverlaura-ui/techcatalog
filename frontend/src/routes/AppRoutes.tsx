import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { ProtectedRoute } from '../components/ProtectedRoute'
import { CatalogPage } from '../pages/CatalogPage'
import { DashboardPage } from '../pages/DashboardPage'
import { EquipmentDetailPage } from '../pages/EquipmentDetailPage'
import { EquipmentFormPage } from '../pages/EquipmentFormPage'
import { FAQPage } from '../pages/FAQPage'
import { LandingPage } from '../pages/LandingPage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { StatisticsPage } from '../pages/StatisticsPage'

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<LandingPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="faq" element={<FAQPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="catalogo" element={<CatalogPage />} />
            <Route path="equipos/:id" element={<EquipmentDetailPage />} />
            <Route path="estadisticas" element={<StatisticsPage />} />
          </Route>
          <Route element={<ProtectedRoute role="admin" />}>
            <Route path="admin" element={<DashboardPage />} />
            <Route path="admin/equipos/nuevo" element={<EquipmentFormPage />} />
            <Route path="admin/equipos/:id/editar" element={<EquipmentFormPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
