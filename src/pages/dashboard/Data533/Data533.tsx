import React, { useState, useEffect } from 'react'
import DashboardLayout from '../../../components/layout/DashboardLayout'
import { usePage } from '../../../contexts/PageContext'
import MailCardView from '../Threshold/components/MailCardView'

interface Mail {
  id: string
  email: string
  password: string
  status: 'active' | 'inactive' | 'suspended'
  package?: string
}

interface Card {
  id: string
  cardNumber: string
  expiryDate: string
  cvv: string
  cardholderName: string
  status: 'add' | 'payment'
  package?: string
  scheduledType?: 'date' | 'time'
  scheduledValue?: string
  note?: string
}

// Mock data: Mail và thẻ đi cùng
const mockMails: Mail[] = [
  { id: '1', email: 'example@gmail.com', password: 'password123', status: 'active', package: 'Premium' },
  { id: '2', email: 'testuser@yahoo.com', password: 'securepass456', status: 'active', package: 'Basic' },
  { id: '3', email: 'admin@outlook.com', password: 'admin789', status: 'inactive', package: 'Premium' },
  { id: '4', email: 'support@hotmail.com', password: 'support2024', status: 'active', package: 'Basic' },
  { id: '5', email: 'vip@protonmail.com', password: 'vipsecure123', status: 'active', package: 'VIP' },
]

const mockCards: Card[] = [
  { id: '1', cardNumber: '4111111111111234', expiryDate: '12/25', cvv: '123', cardholderName: 'John Doe', status: 'add', package: 'Premium', scheduledType: 'date', scheduledValue: '2024-12-31', note: 'Card 1' },
  { id: '2', cardNumber: '5555555555554444', expiryDate: '06/26', cvv: '456', cardholderName: 'Jane Smith', status: 'payment', package: 'Basic', scheduledType: 'time', scheduledValue: '14:30', note: 'Card 2' },
  { id: '3', cardNumber: '4000000000000002', expiryDate: '09/27', cvv: '789', cardholderName: 'Bob Johnson', status: 'add', package: 'Premium', note: 'Card 3' },
  { id: '4', cardNumber: '5105105105105100', expiryDate: '03/28', cvv: '321', cardholderName: 'Alice Brown', status: 'payment', package: 'VIP', scheduledType: 'date', scheduledValue: '2025-01-15', note: 'Card 4' },
  { id: '5', cardNumber: '4242424242424242', expiryDate: '11/25', cvv: '654', cardholderName: 'Charlie Wilson', status: 'add', package: 'Basic', note: 'Card 5' },
]

// Mapping: mailId -> cardIds[] (cho 533)
const mailCardMapping: Record<string, string[]> = {
  '1': ['1', '2'], // example@gmail.com có 2 thẻ
  '2': ['3', '4', '5'], // testuser@yahoo.com có 3 thẻ
  '3': ['1', '3'], // admin@outlook.com có 2 thẻ
  '4': ['2', '4'], // support@hotmail.com có 2 thẻ
  '5': ['5'], // vip@protonmail.com có 1 thẻ
}

const Data533: React.FC = () => {
  const { setPageTitle, setPageDescription, setPageActions, setFilters } = usePage()
  const [showAllInfo, setShowAllInfo] = useState(false)

  useEffect(() => {
    setPageTitle('533')
    setPageDescription('Quản lý dữ liệu 533 - Chọn mail để xem thẻ đi cùng')
    setPageActions(undefined)
    setFilters(undefined)
    return () => {
      setPageTitle('Dashboard')
      setPageDescription(undefined)
      setPageActions(undefined)
      setFilters(undefined)
    }
  }, [setPageTitle, setPageDescription, setPageActions, setFilters])

  return (
    <DashboardLayout>
      <div className="w-full">
        <MailCardView
          mails={mockMails}
          cards={mockCards}
          mailCardMapping={mailCardMapping}
          showAllInfo={showAllInfo}
          onToggleShowAll={() => setShowAllInfo(!showAllInfo)}
        />
      </div>
    </DashboardLayout>
  )
}

export default Data533
