"use client"
import { useRouter } from "next/navigation"
import { Calendar } from "@/components/ui/calendar"

import React from "react"
import { RefreshCw } from "lucide-react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  LogOut,
  ChevronDown,
  ChevronRight,
  X,
  Bell,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  LayoutGrid,
  BarChart2,
  FileText,
  CreditCard,
  List,
  Users,
  Layers,
  DollarSign,
  PanelLeftClose,
  PanelLeft,
  Building2,
  Wallet,
} from "lucide-react"

// Menu configuration with proper icons matching the screenshot
const menuConfig = [
  { id: "workstation", name: "工作台", icon: LayoutGrid, children: null },
  { id: "dashboard", name: "数据看板", icon: BarChart2, children: null },
  {
    id: "income",
    name: "收入管理",
    icon: FileText,
    children: [
      { id: "income-detail", name: "收入明细" },
      { id: "income-exception", name: "异常收入" },
      { id: "income-link", name: "收款链接" },
    ],
  },
  {
    id: "payment",
    name: "支付管理",
    icon: CreditCard,
    children: [
      { id: "payment-detail", name: "支付明细" },
      { id: "payment-exception", name: "异常支付" },
    ],
  },
  {
    id: "transaction",
    name: "流水管理",
    icon: List,
    children: [
      { id: "third-party-flow", name: "三方流水" },
      { id: "exception-flow", name: "异常流水" },
    ],
  },
  { id: "account", name: "账户管理", icon: Users, children: null },
  {
    id: "card",
    name: "卡片管理",
    icon: Layers,
    children: [
      { id: "card-transaction", name: "交易明细" },
      { id: "card-detail", name: "卡片明细" },
    ],
  },
  {
    id: "forex",
    name: "外汇管理",
    icon: DollarSign,
    children: [{ id: "forex-detail", name: "换汇明细" }],
  },
]

// Income distribution data by platform - softer distinct colors for each bar
const incomeDataCNY = [
  { platform: "cbs", amount: 520000, color: "#60a5fa" },
  { platform: "paypal", amount: 380000, color: "#34d399" },
  { platform: "paymax", amount: 290000, color: "#fbbf24" },
  { platform: "payonner", amount: 450000, color: "#f87171" },
  { platform: "万里汇", amount: 320000, color: "#a78bfa" },
  { platform: "汇付天下", amount: 210000, color: "#22d3ee" },
  { platform: "空中云", amount: 168920, color: "#f472b6" },
  { platform: "pingpong", amount: 120000, color: "#818cf8" },
]

const incomeDataUSD = incomeDataCNY.map(item => ({
  ...item,
  amount: Math.round(item.amount / 7.2)
}))

// Expense distribution data by type - softer distinct colors for each bar
const expenseDataCNY = [
  { type: "渠道付款", amount: 450000, color: "#f87171" },
  { type: "客户付款", amount: 320000, color: "#fbbf24" },
  { type: "对公报销", amount: 180000, color: "#60a5fa" },
  { type: "员工报销", amount: 184560, color: "#34d399" },
  { type: "税费缴纳", amount: 100000, color: "#a78bfa" },
]

const expenseDataUSD = expenseDataCNY.map(item => ({
  ...item,
  amount: Math.round(item.amount / 7.2)
}))

// Balance data by platform - softer distinct colors for each bar
const balanceDataCNY = [
  { platform: "cbs", balance: 12500000, color: "#60a5fa" },
  { platform: "paypal", balance: 8200000, color: "#34d399" },
  { platform: "paymax", balance: 5600000, color: "#fbbf24" },
  { platform: "payonner", balance: 7300000, color: "#f87171" },
  { platform: "万里汇", balance: 4200000, color: "#a78bfa" },
  { platform: "汇付天下", balance: 3100000, color: "#22d3ee" },
  { platform: "空中云", balance: 2578900, color: "#f472b6" },
  { platform: "pingpong", balance: 2200000, color: "#818cf8" },
]

const balanceDataUSD = balanceDataCNY.map(item => ({
  ...item,
  balance: Math.round(item.balance / 7.2),
  color: item.color
}))

// Tab content components
function WorkstationContent({ currency, balanceCurrency, setBalanceCurrency, onRefreshBalance }: { currency: string, balanceCurrency: string, setBalanceCurrency: (currency: string) => void, onRefreshBalance: () => void }) {
  const currencySymbol = currency === "USD" ? "$" : "¥"
  const incomeValue = currency === "USD" ? "308,615" : "2,458,920"
  const expenseValue = currency === "USD" ? "154,320" : "1,234,560"
  const incomeNum = currency === "USD" ? 308615 : 2458920
  const expenseNum = currency === "USD" ? 154320 : 1234560
  const abnormalTotal = 8 + 5 // income exceptions + expense exceptions
  
  const incomeChartData = currency === "USD" ? incomeDataUSD : incomeDataCNY
  const expenseChartData = currency === "USD" ? expenseDataUSD : expenseDataCNY
  const currentBalanceData = balanceCurrency === "USD" ? balanceDataUSD : balanceDataCNY
  
  const totalIncome = incomeChartData.reduce((sum, item) => sum + item.amount, 0)
  const totalExpense = expenseChartData.reduce((sum, item) => sum + item.amount, 0)
  const totalBalance = currentBalanceData.reduce((sum, item) => sum + item.balance, 0)

  const formatAmount = (amount: number) => {
    return amount.toLocaleString()
  }

  return (
    <div className="p-6">
      {/* Four stat cards - at top */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Today's Income */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-500 text-sm">今日收入</span>
            <TrendingUp className="h-4 w-4 text-gray-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-2">
            {currencySymbol}{incomeValue}
          </div>
          <div className="flex items-center text-green-500 text-sm">
            <TrendingUp className="h-3 w-3 mr-1" />
            +12.5%
          </div>
        </div>

        {/* Today's Expense */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-500 text-sm">今日支出</span>
            <TrendingDown className="h-4 w-4 text-gray-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-2">
            {currencySymbol}{expenseValue}
          </div>
          <div className="flex items-center text-red-500 text-sm">
            <TrendingDown className="h-3 w-3 mr-1" />
            -8.2%
          </div>
        </div>

        {/* Abnormal Transactions */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-500 text-sm">异常交易</span>
            <AlertCircle className="h-4 w-4 text-gray-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-2">{abnormalTotal}</div>
          <div className="text-gray-400 text-sm">收入{8}笔 + 支出{5}笔</div>
        </div>

        {/* Pending Approval */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-500 text-sm">待审批</span>
            <Users className="h-4 w-4 text-gray-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-2">23</div>
          <div className="text-gray-400 text-sm">5笔大额</div>
        </div>
      </div>

      {/* Balance Area - Bar Chart Style */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold text-gray-900">账户余额明细</h3>
            <div className="text-2xl font-bold text-gray-800 mt-1">{currencySymbol}{formatAmount(totalBalance)}</div>
          </div>
          <Button variant="outline" size="sm" onClick={onRefreshBalance}>
            <RefreshCw className="mr-2 h-4 w-4" />
            刷新余额
          </Button>
        </div>
        <div className="relative">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 h-48 flex flex-col justify-between text-xs text-gray-400 -ml-2">
            <span>{currencySymbol}{formatAmount(Math.max(...currentBalanceData.map(d => d.balance)))}</span>
            <span>{currencySymbol}{formatAmount(Math.round(Math.max(...currentBalanceData.map(d => d.balance)) * 0.5))}</span>
            <span>0</span>
          </div>
          {/* Chart area */}
          <div className="ml-20">
            {/* Grid lines */}
            <div className="absolute left-20 right-0 top-0 h-48 flex flex-col justify-between pointer-events-none">
              {[0, 1, 2].map((i) => (
                <div key={i} className="border-t border-gray-100 w-full" />
              ))}
            </div>
            {/* Bars */}
            <div className="flex items-end justify-between h-48 gap-3 relative z-10">
              {currentBalanceData.map((item) => {
                const maxBalance = Math.max(...currentBalanceData.map(d => d.balance))
                const height = (item.balance / maxBalance) * 100
                const percentage = ((item.balance / totalBalance) * 100).toFixed(1)
                return (
                  <div key={item.platform} className="flex flex-col items-center flex-1 group relative h-full justify-end">
                    {/* Tooltip */}
                    <div 
                      className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap z-20 shadow-lg"
                    >
                      <div className="font-medium">{item.platform}</div>
                      <div className="text-gray-300">{currencySymbol}{formatAmount(item.balance)}</div>
                      <div className="text-sky-300">占比: {percentage}%</div>
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900" />
                    </div>
                    {/* Bar */}
                    <div 
                      className="w-full rounded-t-lg transition-all duration-300 hover:brightness-110 cursor-pointer shadow-sm"
                      style={{ 
                        height: `${Math.max(height, 3)}%`, 
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                )
              })}
            </div>
            {/* X-axis labels */}
            <div className="flex justify-between gap-3 mt-3 border-t border-gray-200 pt-3">
              {currentBalanceData.map((item) => (
                <div key={item.platform} className="flex-1 text-center">
                  <span className="text-xs text-gray-600 font-medium">{item.platform}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Distribution Charts - Improved */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Income Distribution Bar Chart */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-6">当日收入分布</h3>
          <div className="relative">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 h-56 flex flex-col justify-between text-xs text-gray-400 -ml-2">
              <span>{currencySymbol}{formatAmount(Math.max(...incomeChartData.map(d => d.amount)))}</span>
              <span>{currencySymbol}{formatAmount(Math.round(Math.max(...incomeChartData.map(d => d.amount)) * 0.75))}</span>
              <span>{currencySymbol}{formatAmount(Math.round(Math.max(...incomeChartData.map(d => d.amount)) * 0.5))}</span>
              <span>{currencySymbol}{formatAmount(Math.round(Math.max(...incomeChartData.map(d => d.amount)) * 0.25))}</span>
              <span>0</span>
            </div>
            {/* Chart area */}
            <div className="ml-16">
              {/* Grid lines */}
              <div className="absolute left-16 right-0 top-0 h-56 flex flex-col justify-between pointer-events-none">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="border-t border-gray-100 w-full" />
                ))}
              </div>
              {/* Bars */}
              <div className="flex items-end justify-between h-56 gap-3 relative z-10">
                {incomeChartData.map((item) => {
                  const maxAmount = Math.max(...incomeChartData.map(d => d.amount))
                  const height = (item.amount / maxAmount) * 100
                  const percentage = ((item.amount / totalIncome) * 100).toFixed(1)
                  return (
                    <div key={item.platform} className="flex flex-col items-center flex-1 group relative h-full justify-end">
                      {/* Tooltip */}
                      <div 
                        className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap z-20 shadow-lg"
                      >
                        <div className="font-medium">{item.platform}</div>
                        <div className="text-gray-300">{currencySymbol}{formatAmount(item.amount)}</div>
                        <div className="text-blue-300">占比: {percentage}%</div>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900" />
                      </div>
                      {/* Bar */}
                      <div 
                        className="w-full rounded-t-lg transition-all duration-300 hover:brightness-110 cursor-pointer shadow-sm"
                        style={{ 
                          height: `${Math.max(height, 3)}%`, 
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  )
                })}
              </div>
              {/* X-axis labels */}
              <div className="flex justify-between gap-3 mt-3 border-t border-gray-200 pt-3">
                {incomeChartData.map((item) => (
                  <div key={item.platform} className="flex-1 text-center">
                    <span className="text-xs text-gray-600 font-medium">{item.platform}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Expense Distribution Bar Chart */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-6">当日支出分布</h3>
          <div className="relative">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 h-56 flex flex-col justify-between text-xs text-gray-400 -ml-2">
              <span>{currencySymbol}{formatAmount(Math.max(...expenseChartData.map(d => d.amount)))}</span>
              <span>{currencySymbol}{formatAmount(Math.round(Math.max(...expenseChartData.map(d => d.amount)) * 0.75))}</span>
              <span>{currencySymbol}{formatAmount(Math.round(Math.max(...expenseChartData.map(d => d.amount)) * 0.5))}</span>
              <span>{currencySymbol}{formatAmount(Math.round(Math.max(...expenseChartData.map(d => d.amount)) * 0.25))}</span>
              <span>0</span>
            </div>
            {/* Chart area */}
            <div className="ml-16">
              {/* Grid lines */}
              <div className="absolute left-16 right-0 top-0 h-56 flex flex-col justify-between pointer-events-none">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="border-t border-gray-100 w-full" />
                ))}
              </div>
              {/* Bars */}
              <div className="flex items-end justify-between h-56 gap-4 relative z-10">
                {expenseChartData.map((item) => {
                  const maxAmount = Math.max(...expenseChartData.map(d => d.amount))
                  const height = (item.amount / maxAmount) * 100
                  const percentage = ((item.amount / totalExpense) * 100).toFixed(1)
                  return (
                    <div key={item.type} className="flex flex-col items-center flex-1 group relative h-full justify-end">
                      {/* Tooltip */}
                      <div 
                        className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap z-20 shadow-lg"
                      >
                        <div className="font-medium">{item.type}</div>
                        <div className="text-gray-300">{currencySymbol}{formatAmount(item.amount)}</div>
                        <div className="text-red-300">占比: {percentage}%</div>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900" />
                      </div>
                      {/* Bar */}
                      <div 
                        className="w-full rounded-t-lg transition-all duration-300 hover:brightness-110 cursor-pointer shadow-sm"
                        style={{ 
                          height: `${Math.max(height, 3)}%`, 
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  )
                })}
              </div>
              {/* X-axis labels */}
              <div className="flex justify-between gap-4 mt-3 border-t border-gray-200 pt-3">
                {expenseChartData.map((item) => (
                  <div key={item.type} className="flex-1 text-center">
                    <span className="text-xs text-gray-600 font-medium">{item.type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Mock data for income details
const incomeDetailData = [
  { id: "TXN202601290001", time: "2026-01-29 14:32:15", amount: 52800.00, status: "已完成", channel: "PayPal", orderNo: "ORD20260129001", businessLine: "跨境电商", serviceFee: 528.00, payerName: "DAIBAOJIEYUS...", payerAccount: "3602000111200310189" },
  { id: "TXN202601290002", time: "2026-01-29 13:45:22", amount: 18500.50, status: "待确认", channel: "万里汇", orderNo: "ORD20260129002", businessLine: "B2B贸易", serviceFee: 185.00, payerName: "浙商财产保险股...", payerAccount: "4000023719200202544" },
  { id: "TXN202601290003", time: "2026-01-29 11:20:08", amount: 7800.00, status: "已完成", channel: "cbs", orderNo: "ORD20260129003", businessLine: "跨境电商", serviceFee: 78.00, payerName: "浙商财产保险股...", payerAccount: "4000023719200202544" },
  { id: "TXN202601280001", time: "2026-01-28 16:55:33", amount: 125000.00, status: "处理中", channel: "Payoneer", orderNo: "ORD20260128001", businessLine: "服务贸易", serviceFee: 1250.00, payerName: "BINTANG SENI...", payerAccount: "1465838886" },
  { id: "TXN202601280002", time: "2026-01-28 10:12:45", amount: 36200.00, status: "已完成", channel: "汇付天下", orderNo: "ORD20260128002", businessLine: "跨境电商", serviceFee: 362.00, payerName: "杭州昂司堡科技...", payerAccount: "3306003020100009202" },
  { id: "TXN202601270001", time: "2026-01-27 15:30:00", amount: 89500.00, status: "已完成", channel: "PingPong", orderNo: "ORD20260127001", businessLine: "B2B贸易", serviceFee: 895.00, payerName: "HK HERO ENT...", payerAccount: "7470076318388" },
  { id: "TXN202601270002", time: "2026-01-27 09:45:18", amount: 22100.00, status: "已退款", channel: "空中云", orderNo: "ORD20260127002", businessLine: "服务贸易", serviceFee: 221.00, payerName: "ShunGuang Te...", payerAccount: "47412048113" },
  { id: "TXN202601260001", time: "2026-01-26 14:20:55", amount: 45600.00, status: "已完成", channel: "PayMax", orderNo: "ORD20260126001", businessLine: "跨境电商", serviceFee: 456.00, payerName: "OAK TECHNOL...", payerAccount: "60134309257" },
  { id: "TXN202601260002", time: "2026-01-26 11:05:30", amount: 15800.00, status: "待确认", channel: "PayPal", orderNo: "ORD20260126002", businessLine: "B2B贸易", serviceFee: 158.00, payerName: "YEW TECHNOL...", payerAccount: "60134306959" },
  { id: "TXN202601250001", time: "2026-01-25 16:40:12", amount: 68900.00, status: "已完成", channel: "万里汇", orderNo: "ORD20260125001", businessLine: "服务贸易", serviceFee: 689.00, payerName: "TecDo Hong K...", payerAccount: "-" },
]

// Income Detail Content Component
function IncomeDetailContent({ currency }: { currency: string }) {
  const [filters, setFilters] = useState({
    transactionNo: "",
    orderNo: "",
    status: "",
    channel: "",
    businessLine: "",
    payerName: "",
    startDate: "",
    endDate: "",
  })
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10

  const currencySymbol = currency === "USD" ? "$" : "¥"

  const statusOptions = ["全部", "已完成", "待确认", "处理中", "已退款"]
  const channelOptions = ["全部", "cbs", "PayPal", "PayMax", "Payoneer", "万里汇", "汇付天下", "空中云", "PingPong"]
  const businessLineOptions = ["全部", "跨境电商", "B2B贸易", "服务贸易"]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "已完成": return "bg-green-100 text-green-700"
      case "待确认": return "bg-yellow-100 text-yellow-700"
      case "处理中": return "bg-blue-100 text-blue-700"
      case "已退款": return "bg-gray-100 text-gray-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  const handleSearch = () => {
    setCurrentPage(1)
  }

  const handleReset = () => {
    setFilters({
      transactionNo: "",
      orderNo: "",
      status: "",
      channel: "",
      businessLine: "",
      payerName: "",
      startDate: "",
      endDate: "",
    })
  }

  return (
    <div className="p-6">
      {/* Filter Area */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
        <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
          <span className="font-medium">过滤条件</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">交易号</label>
            <input
              type="text"
              placeholder="请输入交易号"
              value={filters.transactionNo}
              onChange={(e) => setFilters({ ...filters, transactionNo: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">订单号</label>
            <input
              type="text"
              placeholder="请输入订单号"
              value={filters.orderNo}
              onChange={(e) => setFilters({ ...filters, orderNo: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">状态</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {statusOptions.map((opt) => (
                <option key={opt} value={opt === "全部" ? "" : opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">支付渠道</label>
            <select
              value={filters.channel}
              onChange={(e) => setFilters({ ...filters, channel: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {channelOptions.map((opt) => (
                <option key={opt} value={opt === "全部" ? "" : opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">业务线</label>
            <select
              value={filters.businessLine}
              onChange={(e) => setFilters({ ...filters, businessLine: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {businessLineOptions.map((opt) => (
                <option key={opt} value={opt === "全部" ? "" : opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">付款方名称</label>
            <input
              type="text"
              placeholder="请输入付款方名称"
              value={filters.payerName}
              onChange={(e) => setFilters({ ...filters, payerName: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">开始日期</label>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">结束日期</label>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="flex items-center justify-end gap-3">
          <Button variant="outline" size="sm" onClick={handleReset} className="bg-transparent">
            重置
          </Button>
          <Button size="sm" onClick={handleSearch} className="bg-blue-500 hover:bg-blue-600 text-white">
            搜索
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent">
            导出Excel
          </Button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">交易号</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">交易时间</th>
                <th className="text-right py-3 px-4 font-medium text-gray-600 whitespace-nowrap">金额</th>
                <th className="text-center py-3 px-4 font-medium text-gray-600 whitespace-nowrap">状态</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">支付渠道</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">订单号</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">业务线</th>
                <th className="text-right py-3 px-4 font-medium text-gray-600 whitespace-nowrap">平台服务费</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">付款方名称</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">付款方账户</th>
                <th className="text-center py-3 px-4 font-medium text-gray-600 whitespace-nowrap">操作</th>
              </tr>
            </thead>
            <tbody>
              {incomeDetailData.map((item, index) => (
                <tr key={item.id} className={`border-b border-gray-100 hover:bg-gray-50 ${index % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}>
                  <td className="py-3 px-4 text-blue-600 whitespace-nowrap">{item.id}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.time}</td>
                  <td className="py-3 px-4 text-right text-gray-900 font-medium whitespace-nowrap">{currencySymbol}{item.amount.toLocaleString()}</td>
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <span className={`inline-block px-2 py-1 rounded text-xs ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.channel}</td>
                  <td className="py-3 px-4 text-blue-600 whitespace-nowrap">{item.orderNo}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.businessLine}</td>
                  <td className="py-3 px-4 text-right text-gray-600 whitespace-nowrap">{currencySymbol}{item.serviceFee.toLocaleString()}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap max-w-[120px] truncate" title={item.payerName}>{item.payerName}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap max-w-[150px] truncate" title={item.payerAccount}>{item.payerAccount}</td>
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <button className="text-blue-600 hover:text-blue-800 text-sm">查看详情</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50">
          <div className="text-sm text-gray-500">
            共 {incomeDetailData.length} 条记录
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">每页显示</span>
            <select className="border border-gray-300 rounded px-2 py-1 text-sm bg-white">
              <option>10</option>
              <option>20</option>
              <option>50</option>
            </select>
            <span className="text-sm text-gray-500">条</span>
            <div className="flex items-center gap-1 ml-4">
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100 disabled:opacity-50" disabled>
                上一页
              </button>
              <span className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</span>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100 disabled:opacity-50" disabled>
                下一页
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Platform options
const platformOptions = ["cbs", "PayPal", "PayMax", "Payoneer", "万里汇", "汇付天下", "空中云", "PingPong"]

// Mock data for payment links
const paymentLinkData = [
  { id: "PL001", title: "20470---湖南杰斯特", amount: "付款方输入", type: "多次收款", status: "启用", statusLabel: "未支付", platform: "空中云", expireDate: "2027-02-03", orderRef: "-" },
  { id: "PL002", title: "广告费-10020 熊猫出海", amount: "付款方输入", type: "多次收款", status: "启用", statusLabel: "已支付", platform: "空中云", expireDate: "2026-12-31", orderRef: "-" },
  { id: "PL003", title: "广告费-8564 合光", amount: "付款方输入", type: "多次收款", status: "启用", statusLabel: "已支付", platform: "PayPal", expireDate: "2026-12-31", orderRef: "-" },
  { id: "PL004", title: "17532---畅堂", amount: "付款方输入", type: "多次收款", status: "启用", statusLabel: "已支付", platform: "万里汇", expireDate: "2027-02-02", orderRef: "-" },
  { id: "PL005", title: "26076---圣唯", amount: "付款方输入", type: "多次收款", status: "启用", statusLabel: "已支付", platform: "PingPong", expireDate: "2027-01-30", orderRef: "-" },
  { id: "PL006", title: "11908---木东", amount: "付款方输入", type: "多次收款", status: "停用", statusLabel: "已支付", platform: "汇付天下", expireDate: "2027-01-30", orderRef: "-" },
  { id: "PL007", title: "20470---湖南杰斯特", amount: "付款方输入", type: "单次付款", status: "启用", statusLabel: "已支付", platform: "空中云", expireDate: "2027-01-29", orderRef: "-" },
  { id: "PL008", title: "29542---广州美臻科技集团有限公司", amount: "付款方输入", type: "多次收款", status: "启用", statusLabel: "已支付", platform: "cbs", expireDate: "2027-01-29", orderRef: "-" },
  { id: "PL009", title: "17187---Towin", amount: "付款方输入", type: "多次收款", status: "启用", statusLabel: "已支付", platform: "PayMax", expireDate: "2027-01-28", orderRef: "-" },
  { id: "PL010", title: "4648---新锐伟业", amount: "付款方输入", type: "单次付款", status: "停用", statusLabel: "已支付", platform: "Payoneer", expireDate: "2027-01-28", orderRef: "-" },
]

// Payment Link List Content
function PaymentLinkContent({ onOpenCreate, onOpenDetail }: { onOpenCreate: () => void, onOpenDetail: (id: string) => void }) {
  const [searchText, setSearchText] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [typeFilter, setTypeFilter] = useState("")
  const [platformFilter, setPlatformFilter] = useState<string[]>([])
  const [dateFilter, setDateFilter] = useState("")
  const [showPlatformDropdown, setShowPlatformDropdown] = useState(false)
  const [actionMenuOpen, setActionMenuOpen] = useState<string | null>(null)
  const [linkData, setLinkData] = useState(paymentLinkData)

  const getStatusLabelColor = (statusLabel: string) => {
    switch (statusLabel) {
      case "已支付": return "bg-green-100 text-green-700"
      case "未支付": return "bg-orange-100 text-orange-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  const togglePlatform = (platform: string) => {
    setPlatformFilter(prev => 
      prev.includes(platform) 
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    )
  }

  const toggleStatus = (id: string) => {
    setLinkData(prev => prev.map(item => 
      item.id === id 
        ? { ...item, status: item.status === "启用" ? "停用" : "启用" }
        : item
    ))
    setActionMenuOpen(null)
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">收款链接</h2>
          <p className="text-gray-500 text-sm mt-1">创建并发送链接给你的顾客</p>
        </div>
        <Button onClick={onOpenCreate} className="bg-green-500 hover:bg-green-600 text-white">
          创建链接
        </Button>
      </div>

      {/* Filter Area */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
        {/* Search Input */}
        <div className="mb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="搜索标题或订单参考"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full border border-gray-300 rounded-md pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Filter Row */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">所有状态</option>
            <option value="启用">启用</option>
            <option value="停用">停用</option>
          </select>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">所有类型</option>
            <option value="单次付款">单次付款</option>
            <option value="多次收款">多次收款</option>
          </select>

          {/* Platform Filter - Multi-select */}
          <div className="relative">
            <button
              onClick={() => setShowPlatformDropdown(!showPlatformDropdown)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center gap-2"
            >
              <span>{platformFilter.length > 0 ? `已选${platformFilter.length}个平台` : "平台类型"}</span>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </button>
            {showPlatformDropdown && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-20 min-w-[160px]">
                {platformOptions.map((platform) => (
                  <label key={platform} className="flex items-center px-3 py-2 hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={platformFilter.includes(platform)}
                      onChange={() => togglePlatform(platform)}
                      className="mr-2 rounded border-gray-300"
                    />
                    <span className="text-sm">{platform}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Date Filter */}
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">标题</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">金额</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">类型</th>
                <th className="text-center py-3 px-4 font-medium text-gray-600 whitespace-nowrap">状态</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">平台</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">停用日期</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">订单参考</th>
                <th className="text-center py-3 px-4 font-medium text-gray-600 whitespace-nowrap">操作</th>
              </tr>
            </thead>
            <tbody>
              {linkData.map((item, index) => (
                <tr key={item.id} className={`border-b border-gray-100 hover:bg-gray-50 ${index % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${item.status === "启用" ? "bg-green-500" : "bg-gray-400"}`} />
                      <button onClick={() => onOpenDetail(item.id)} className="text-gray-900 hover:text-blue-600">{item.title}</button>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.amount}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.type}</td>
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <span className={`inline-block px-2 py-1 rounded text-xs ${getStatusLabelColor(item.statusLabel)}`}>
                      {item.statusLabel}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.platform}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.expireDate}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.orderRef}</td>
                  <td className="py-3 px-4 text-center whitespace-nowrap relative">
                    <button 
                      onClick={() => setActionMenuOpen(actionMenuOpen === item.id ? null : item.id)}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="6" r="2" />
                        <circle cx="12" cy="12" r="2" />
                        <circle cx="12" cy="18" r="2" />
                      </svg>
                    </button>
                    {actionMenuOpen === item.id && (
                      <div className="absolute right-4 top-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-20 min-w-[100px]">
                        <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50">分享链接</button>
                        <button 
                          onClick={() => toggleStatus(item.id)}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50"
                        >
                          {item.status === "启用" ? "停用" : "启用"}
                        </button>
                        <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50">编辑</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100 disabled:opacity-50" disabled>
              {"<"}
            </button>
            <span className="text-sm text-gray-600">第1页</span>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">
              {">"}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">每页展示数量</span>
            <select className="border border-gray-300 rounded px-2 py-1 text-sm bg-white">
              <option>10</option>
              <option>20</option>
              <option>50</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}

// Platform icons/colors mapping
const platformStyles: Record<string, { color: string; bgColor: string; icon: string }> = {
  "cbs": { color: "#3b82f6", bgColor: "#eff6ff", icon: "C" },
  "PayPal": { color: "#0070ba", bgColor: "#e6f4ff", icon: "P" },
  "PayMax": { color: "#f59e0b", bgColor: "#fffbeb", icon: "M" },
  "Payoneer": { color: "#ff6600", bgColor: "#fff7ed", icon: "P" },
  "万里汇": { color: "#10b981", bgColor: "#ecfdf5", icon: "万" },
  "汇付天下": { color: "#8b5cf6", bgColor: "#f5f3ff", icon: "汇" },
  "空中云": { color: "#06b6d4", bgColor: "#ecfeff", icon: "空" },
  "PingPong": { color: "#ec4899", bgColor: "#fdf2f8", icon: "PP" },
}

// Create Payment Link Content
function CreatePaymentLinkContent({ onBack }: { onBack: () => void }) {
  const [selectedPlatform, setSelectedPlatform] = useState("")
  const [formData, setFormData] = useState({
    currency: "",
    title: "",
    description: "",
    internalNote: "",
    collectAddress: false,
    collectPhone: false,
    collectOrderRef: false,
    collectMessage: true,
    linkType: "多次收款",
    expireDate: "",
  })

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-md">
          <ChevronRight className="h-5 w-5 text-gray-600 rotate-180" />
        </button>
        <h2 className="text-xl font-semibold text-gray-900">创建收款链接</h2>
      </div>

      {/* Platform Selection - Card Grid */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
        <label className="block text-base font-semibold text-gray-900 mb-1">选择支付平台</label>
        <p className="text-gray-500 text-sm mb-5">请选择您要创建收款链接的平台</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {platformOptions.map((platform) => {
            const style = platformStyles[platform] || { color: "#6b7280", bgColor: "#f3f4f6", icon: platform[0] }
            const isSelected = selectedPlatform === platform
            return (
              <button
                key={platform}
                onClick={() => setSelectedPlatform(platform)}
                className={`relative flex flex-col items-center p-5 rounded-xl border-2 transition-all duration-200 ${
                  isSelected 
                    ? "border-blue-500 bg-blue-50 shadow-md" 
                    : "border-gray-200 hover:border-gray-300 hover:shadow-sm bg-white"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2">
                    <svg className="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
                <div 
                  className="h-12 w-12 rounded-xl flex items-center justify-center text-lg font-bold mb-3"
                  style={{ backgroundColor: style.bgColor, color: style.color }}
                >
                  {style.icon}
                </div>
                <span className={`text-sm font-medium ${isSelected ? "text-blue-700" : "text-gray-700"}`}>
                  {platform}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Form Content based on selected platform */}
      {selectedPlatform === "空中云" ? (
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          {/* Transaction Limit Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="h-5 w-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs shrink-0">i</div>
              <div>
                <p className="font-medium text-gray-900">您的交易限额为 10000.00 HKD</p>
                <p className="text-gray-600 text-sm mt-1">
                  客户无法通过此收款链接支付超过 10000.00 HKD 的金额。您可以在
                  <a href="#" className="text-blue-600 underline">支付设置</a>
                  中请求更改交易限额。
                </p>
              </div>
            </div>
          </div>

          {/* Currency Selection */}
          <div className="mb-5">
            <label className="block text-sm text-gray-700 mb-2">选择本链接可以支持的<span className="text-blue-600">收款币种</span></label>
            <select
              value={formData.currency}
              onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">搜索或选择币种</option>
              <option value="HKD">HKD</option>
              <option value="USD">USD</option>
              <option value="CNY">CNY</option>
              <option value="EUR">EUR</option>
            </select>
          </div>

          {/* Title */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">标题</label>
            <input
              type="text"
              placeholder="单号#12345，会员缴费"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div className="mb-5">
            <label className="block text-sm text-gray-700 mb-1">
              <span className="font-medium">描述</span>
              <span className="text-gray-400 ml-2">选填</span>
            </label>
            <textarea
              placeholder="款项详情"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
            />
            <p className="text-blue-600 text-xs mt-1">此描述对客户可见，能帮助他们了解此支付链接的用途。</p>
          </div>

          {/* Internal Note */}
          <div className="mb-6">
            <label className="block text-sm text-gray-700 mb-1">
              <span className="font-medium">内部标注</span>
              <span className="text-gray-400 ml-2">选填</span>
            </label>
            <input
              type="text"
              placeholder="该项对付款人不可见"
              value={formData.internalNote}
              onChange={(e) => setFormData({ ...formData, internalNote: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-gray-500 text-xs mt-1">此参考资料仅您的账号可见，提供了关于这笔交易的信息，以便您记录。</p>
          </div>

          {/* Customer Info Collection */}
          <div className="mb-6">
            <h3 className="text-base font-semibold text-gray-900 mb-2">向客户收集的信息</h3>
            <p className="text-gray-600 text-sm mb-4">
              我们将对所有交易收集<span className="text-blue-600">姓名</span>和<span className="text-blue-600">电子邮箱</span>。您可以要求您的客户提供更多附加信息。
            </p>
            <div className="space-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.collectAddress}
                  onChange={(e) => setFormData({ ...formData, collectAddress: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <span className="text-sm text-gray-700">客户地址</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.collectPhone}
                  onChange={(e) => setFormData({ ...formData, collectPhone: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <span className="text-sm text-gray-700">电话号码</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.collectOrderRef}
                  onChange={(e) => setFormData({ ...formData, collectOrderRef: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <span className="text-sm text-gray-700">订单参考</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.collectMessage}
                  onChange={(e) => setFormData({ ...formData, collectMessage: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <span className="text-sm text-gray-700">附言</span>
                <span className="text-gray-400 text-xs">选填</span>
              </label>
            </div>
          </div>

          {/* Link Settings */}
          <div className="mb-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4">链接设置</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">类型</label>
              <p className="text-gray-600 text-sm">此链接支持多次收款。</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">停用日期</label>
              <input
                type="date"
                value={formData.expireDate}
                onChange={(e) => setFormData({ ...formData, expireDate: e.target.value })}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <Button variant="outline" className="bg-transparent">预览</Button>
            <Button className="bg-gray-800 hover:bg-gray-900 text-white">创建</Button>
          </div>
        </div>
      ) : selectedPlatform ? (
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
          <div className="text-gray-400 text-lg">{selectedPlatform} 平台</div>
          <p className="text-gray-300 mt-2">功能开发中...</p>
        </div>
      ) : null}
    </div>
  )
}

// Payment Link Detail Content
function PaymentLinkDetailContent({ linkId, onBack }: { linkId: string, onBack: () => void }) {
  const linkInfo = paymentLinkData.find(l => l.id === linkId) || paymentLinkData[0]
  
  // Mock transaction data for this link
  const transactions = [
    { payDate: "2026-02-01 14:30:00", customer: "张三", status: "支付成功", amount: 5000.00, message: "广告费用支付" },
    { payDate: "2026-01-28 10:15:00", customer: "李四", status: "支付成功", amount: 3200.00, message: "会员续费" },
    { payDate: "2026-01-25 16:45:00", customer: "王五", status: "支付失败", amount: 1500.00, message: "订单支付" },
    { payDate: "2026-01-20 09:00:00", customer: "赵六", status: "支付成功", amount: 8800.00, message: "服务费" },
  ]

  const getStatusColor = (status: string) => {
    return status === "支付成功" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-md">
          <ChevronRight className="h-5 w-5 text-gray-600 rotate-180" />
        </button>
        <h2 className="text-xl font-semibold text-gray-900">链接详情</h2>
      </div>

      {/* Link Details Card */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6">
        <h3 className="text-base font-semibold text-gray-900 mb-4">链接信息</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">标题</label>
            <p className="text-sm text-gray-900">{linkInfo.title}</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">平台</label>
            <p className="text-sm text-gray-900">{linkInfo.platform}</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">类型</label>
            <p className="text-sm text-gray-900">{linkInfo.type}</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">状态</label>
            <p className="text-sm text-gray-900">{linkInfo.status}</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">停用日期</label>
            <p className="text-sm text-gray-900">{linkInfo.expireDate}</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">收款币种</label>
            <p className="text-sm text-gray-900">HKD</p>
          </div>
          <div className="col-span-2 md:col-span-3">
            <label className="block text-xs text-gray-500 mb-1">描述</label>
            <p className="text-sm text-gray-900">款项详情 - 客户付款</p>
          </div>
          <div className="col-span-2 md:col-span-3">
            <label className="block text-xs text-gray-500 mb-1">内部标注</label>
            <p className="text-sm text-gray-900">内部参考号: INT-{linkInfo.id}</p>
          </div>
          <div className="col-span-2 md:col-span-3">
            <label className="block text-xs text-gray-500 mb-1">收集信息</label>
            <p className="text-sm text-gray-900">姓名、电子邮箱、附言</p>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200">
          <h3 className="text-base font-semibold text-gray-900">交易清单</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">付款日期</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">客户</th>
                <th className="text-center py-3 px-4 font-medium text-gray-600 whitespace-nowrap">状态</th>
                <th className="text-right py-3 px-4 font-medium text-gray-600 whitespace-nowrap">金额</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">留言</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, index) => (
                <tr key={index} className={`border-b border-gray-100 hover:bg-gray-50 ${index % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{tx.payDate}</td>
                  <td className="py-3 px-4 text-gray-900 whitespace-nowrap">{tx.customer}</td>
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <span className={`inline-block px-2 py-1 rounded text-xs ${getStatusColor(tx.status)}`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-gray-900 font-medium whitespace-nowrap">¥{tx.amount.toLocaleString()}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{tx.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {transactions.length === 0 && (
          <div className="p-8 text-center text-gray-400">
            暂无交易记录
          </div>
        )}
      </div>
    </div>
  )
}

// Mock data for payment details
const paymentDetailData = [
  { id: "B26001498-D001", type: "原始", ykbNo: "B26001498", docType: "多主体对公付款单", applicant: "陈奕文", applyDate: "2026-01-29", payeeName: "DAIBAOJIEYUS...", accountType: "对公账户", bankNo: "3602000111200310189", entity: "TEC-AD LIMITED", amount: 14117, currency: "CNY", swiftCode: "", status: "付款成功" },
  { id: "B26001466-D001", type: "原始", ykbNo: "B26001466", docType: "多主体对公付款单", applicant: "陈奕文", applyDate: "2026-01-28", payeeName: "浙商财产保险股...", accountType: "对公账户", bankNo: "4000023719200202544", entity: "钛动科技股份有...", amount: 3731.5, currency: "CNY", swiftCode: "", status: "审批中" },
  { id: "B26001463-D001", type: "原始", ykbNo: "B26001463", docType: "多主体对公付款单", applicant: "陈奕文", applyDate: "2026-01-28", payeeName: "浙商财产保险股...", accountType: "对公账户", bankNo: "4000023719200202544", entity: "钛动科技股份有...", amount: 701, currency: "CNY", swiftCode: "", status: "匹配中" },
  { id: "B26001440-D001", type: "原始", ykbNo: "B26001440", docType: "多主体客户付款单", applicant: "李倩颖", applyDate: "2026-01-27", payeeName: "BINTANG SENI...", accountType: "对公账户", bankNo: "1465838886", entity: "TEC-AD LIMITED", amount: 5475.38, currency: "USD", swiftCode: "CENAIDJAXXX", status: "付款成功" },
  { id: "B26001433-D001", type: "原始", ykbNo: "B26001433", docType: "多主体客户付款单", applicant: "郑玲珊", applyDate: "2026-01-27", payeeName: "杭州昂司堡科技...", accountType: "对公账户", bankNo: "3306003020100009202", entity: "江苏钛动科技有...", amount: 20000, currency: "CNY", swiftCode: "", status: "付款失败" },
  { id: "B26001303-D001", type: "原始", ykbNo: "B26001303", docType: "多主体客户付款单", applicant: "林婉琪", applyDate: "2026-01-29", payeeName: "HK HERO ENT...", accountType: "对公账户", bankNo: "7470076318388", entity: "TEC-AD LIMITED", amount: 221.44, currency: "USD", swiftCode: "HSBCHKHHHKH", status: "付款成功" },
  { id: "B26001303-D002", type: "原始", ykbNo: "B26001303", docType: "多主体客户付款单", applicant: "林婉琪", applyDate: "2026-01-29", payeeName: "ShunGuang Te...", accountType: "对公账户", bankNo: "47412048113", entity: "TEC-AD LIMITED", amount: 2249.9, currency: "USD", swiftCode: "SCBLHKHHHXX", status: "审批中" },
  { id: "B26001303-D003", type: "原始", ykbNo: "B26001303", docType: "多主体客户付款单", applicant: "林婉琪", applyDate: "2026-01-29", payeeName: "OAK TECHNOL...", accountType: "对公账户", bankNo: "60134309257", entity: "TEC-AD LIMITED", amount: 279.62, currency: "USD", swiftCode: "WUBAHKHHXXX", status: "匹配中" },
  { id: "B26001303-D004", type: "原始", ykbNo: "B26001303", docType: "多主体客户付款单", applicant: "林婉琪", applyDate: "2026-01-29", payeeName: "YEW TECHNOL...", accountType: "对公账户", bankNo: "60134306959", entity: "TEC-AD LIMITED", amount: 3675.79, currency: "USD", swiftCode: "WUBAHKHHXXX", status: "付款成功" },
  { id: "B26001334-D001", type: "原始", ykbNo: "B26001334", docType: "客户付款单", applicant: "梁悻桐", applyDate: "2026-01-26", payeeName: "汇付天下原路退款", accountType: "对公账户", bankNo: "-", entity: "TecDo Hong K...", amount: 100, currency: "USD", swiftCode: "", status: "付款失败" },
]

// Payment Detail Content
function PaymentDetailContent({ currency, onViewDetail }: { currency: string, onViewDetail: (id: string) => void }) {
  const [filters, setFilters] = useState({
    detailId: "",
    ykbNo: "",
    status: "",
    applicant: "",
    startDate: "",
    endDate: "",
  })

  const currencySymbol = currency === "USD" ? "$" : "¥"

  const statusOptions = ["全部", "付款成功", "付款失败", "审批中", "匹配中"]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "付款成功": return "bg-green-100 text-green-700"
      case "付款失败": return "bg-red-100 text-red-700"
      case "审批中": return "bg-yellow-100 text-yellow-700"
      case "匹配中": return "bg-blue-100 text-blue-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="p-6">
      {/* Filter Area */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
        <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
          <span className="font-medium">过滤条件</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">明细ID</label>
            <input
              type="text"
              placeholder="请输入明细ID"
              value={filters.detailId}
              onChange={(e) => setFilters({ ...filters, detailId: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">易快报编号</label>
            <input
              type="text"
              placeholder="请输入易快报编号"
              value={filters.ykbNo}
              onChange={(e) => setFilters({ ...filters, ykbNo: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">状态</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {statusOptions.map((opt) => (
                <option key={opt} value={opt === "全部" ? "" : opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">申请人</label>
            <input
              type="text"
              placeholder="请输入申请人"
              value={filters.applicant}
              onChange={(e) => setFilters({ ...filters, applicant: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">申请日期(开始)</label>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">申请日期(结束)</label>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="flex items-center justify-end gap-3">
          <Button variant="outline" size="sm" className="bg-transparent">
            重置
          </Button>
          <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white">
            搜索
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent">
            导出Excel
          </Button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">明细ID</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">操作类型</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">易快报编号</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">单据类型</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">申请人</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">申请日期</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">收款人姓名</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">银行账户类型</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">银行卡号</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">法人主体</th>
                <th className="text-right py-3 px-4 font-medium text-gray-600 whitespace-nowrap">付款金额</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">付款币种</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">SwiftCode</th>
                <th className="text-center py-3 px-4 font-medium text-gray-600 whitespace-nowrap">状态</th>
                <th className="text-center py-3 px-4 font-medium text-gray-600 whitespace-nowrap">详情按钮</th>
              </tr>
            </thead>
            <tbody>
              {paymentDetailData.map((item, index) => (
                <tr key={item.id} className={`border-b border-gray-100 hover:bg-gray-50 ${index % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}>
                  <td className="py-3 px-4 text-gray-900 whitespace-nowrap">{item.id}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.type}</td>
                  <td className="py-3 px-4 text-blue-600 whitespace-nowrap">{item.ykbNo}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.docType}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.applicant}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.applyDate}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap max-w-[100px] truncate" title={item.payeeName}>{item.payeeName}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.accountType}</td>
                  <td className="py-3 px-4 text-blue-600 whitespace-nowrap">{item.bankNo}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap max-w-[100px] truncate" title={item.entity}>{item.entity}</td>
                  <td className="py-3 px-4 text-right text-gray-900 font-medium whitespace-nowrap">{item.amount.toLocaleString()}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.currency}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.swiftCode || "-"}</td>
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <span className={`inline-block px-2 py-1 rounded text-xs ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <button 
                      onClick={() => onViewDetail(item.id)}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      查看详情
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50">
          <div className="text-sm text-gray-500">
            共 {paymentDetailData.length} 条记录
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">每页数量</span>
            <select className="border border-gray-300 rounded px-2 py-1 text-sm bg-white">
              <option>20</option>
              <option>50</option>
              <option>100</option>
            </select>
            <span className="text-sm text-gray-500 ml-4">21-40 共 41880</span>
            <div className="flex items-center gap-1 ml-2">
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100 disabled:opacity-50" disabled>
                {"<"}
              </button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">
                {">"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Payment Detail View Content (for viewing a specific payment)
function PaymentDetailViewContent({ detailId, onBack }: { detailId: string, onBack: () => void }) {
  const detail = paymentDetailData.find(d => d.id === detailId) || paymentDetailData[0]
  
  const handleDownloadPDF = () => {
    // Create a simple PDF-like content
    const content = `
付款成功确认函

===============================

付款方信息
---------
付款主体: TecDo Hong Kong Limited
账户属性: 离岸户
付款账号: OSA122914633632701-CHINA MERCHANTS BANK
付款金额: ${detail.currency} ${detail.amount.toLocaleString()}
用途: 业务付款
打款说明: 提单人：唐舒婷;手续费：供应商承担双方手续费;工作室：CFC-Polaris-PM3组

收款方信息
---------
收款账号类型: 企业账户
收款账号: Wilbergomeze@gmail.com
收款人名称: Wilber Gomez
开户银行: PayPal

流水信息
---------
交易日期: 2026-02-03 10:00:13
支付平台: PayPal
交易编号: FUNDS_B26001795-D002_20260203173549
来源流水号: 1D638548B07034123
交易金额: ${detail.currency} ${detail.amount.toLocaleString()}
款项性质: 业务付款-达人营销

===============================
此确认函由系统自动生成
    `
    
    const blob = new Blob([content], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = '付款成功确认函.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-md">
            <ChevronRight className="h-5 w-5 text-gray-600 rotate-180" />
          </button>
          <h2 className="text-xl font-semibold text-gray-900">付款详情</h2>
        </div>
        {detail.status === "付款成功" && (
          <Button onClick={handleDownloadPDF} className="bg-blue-500 hover:bg-blue-600 text-white">
            <FileText className="h-4 w-4 mr-2" />
            下载付款成功确认函
          </Button>
        )}
      </div>

      {/* 付款方信息 */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
              <Users className="h-3 w-3 text-blue-600" />
            </div>
            <h3 className="text-base font-semibold text-blue-600">付款方信息</h3>
          </div>
          <span className="text-green-600 text-sm">已确认</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">付款主体</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2">TecDo Hong Kong Limited</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">账户属性</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2">离岸户</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">付款账号</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2">OSA122914633632701-CHINA MERCHANTS BANK</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">付款金额</label>
            <p className="text-sm font-medium text-white bg-green-500 rounded px-3 py-2">{detail.currency} {detail.amount.toLocaleString()}</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">用途</label>
            <p className="text-sm text-gray-400 bg-gray-50 rounded px-3 py-2">请输入用途</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">摘要</label>
            <p className="text-sm text-gray-400 bg-gray-50 rounded px-3 py-2">请输入摘要</p>
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-xs text-gray-500 mb-1">打款说明</label>
          <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2">提单人：唐舒婷;手续费：供应商承担双方手续费;工作室：CFC-Polaris-PM3组</p>
        </div>
      </div>

      {/* 收款方信息 */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
              <Users className="h-3 w-3 text-blue-600" />
            </div>
            <h3 className="text-base font-semibold text-blue-600">收款方信息</h3>
          </div>
          <span className="text-green-600 text-sm">已确认</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">收款账号类型</label>
            <p className="text-sm text-gray-400 bg-gray-50 rounded px-3 py-2">请选择</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">收款账号</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2">Wilbergomeze@gmail.com</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">收款人名称</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2">Wilber Gomez</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">开户银行</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2">-</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">开户网点</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2">-</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">费用承担方</label>
            <p className="text-sm text-gray-400 bg-gray-50 rounded px-3 py-2">请选择</p>
          </div>
        </div>
      </div>

      {/* 流水信息 */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
              <FileText className="h-3 w-3 text-blue-600" />
            </div>
            <h3 className="text-base font-semibold text-blue-600">流水信息</h3>
          </div>
          <span className="text-green-600 text-sm flex items-center gap-1">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            已完成
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">交易日期</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2 border border-gray-200">2026-02-03 10:00:13</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">支付平台</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2 border border-gray-200">PayPal</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">交易编号</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2 border border-gray-200">FUNDS_B26001795-D002_20260203173549</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">来源流水号</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2 border border-gray-200">1D638548B07034123</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">付款账户</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2 border border-gray-200">paypal@tec-do.com</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">收款账户</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2 border border-gray-200">Wilbergomeze@gmail.com</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">交易金额</label>
            <p className="text-sm font-medium text-green-600 bg-green-50 rounded px-3 py-2 border border-green-200">{detail.currency} {detail.amount.toLocaleString()}</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">币种</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2 border border-gray-200">{detail.currency}</p>
          </div>
          <div className="col-span-2">
            <label className="block text-xs text-gray-500 mb-1">款项性质</label>
            <p className="text-sm text-gray-900 bg-gray-50 rounded px-3 py-2 border border-gray-200">业务付款-达人营销</p>
          </div>
        </div>
      </div>

      {/* 审批历史 */}
      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
            <FileText className="h-3 w-3 text-blue-600" />
          </div>
          <h3 className="text-base font-semibold text-blue-600">审批历史</h3>
        </div>
        <div className="space-y-4">
          {/* Timeline Item 1 */}
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="h-3 w-3 rounded-full bg-gray-300" />
              <div className="w-0.5 h-full bg-gray-200" />
            </div>
            <div className="flex-1 pb-4">
              <p className="text-xs text-gray-400 mb-1">2026-02-03 10:00:13</p>
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                <p className="text-sm font-medium text-gray-900">支付成功 <span className="font-normal text-gray-500">系统</span></p>
                <p className="text-sm text-gray-500 mt-1">支付成功</p>
              </div>
            </div>
          </div>
          {/* Timeline Item 2 */}
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="h-3 w-3 rounded-full bg-green-500" />
              <div className="w-0.5 h-full bg-gray-200" />
            </div>
            <div className="flex-1 pb-4">
              <p className="text-xs text-gray-400 mb-1">2026-02-03 09:35:50</p>
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                <p className="text-sm font-medium text-gray-900">审批通过 <span className="font-normal text-gray-500">何楚筠 (FINANCE_MANAGER)</span></p>
                <p className="text-sm text-green-600 mt-1">审批通过</p>
              </div>
            </div>
          </div>
          {/* Timeline Item 3 */}
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="h-3 w-3 rounded-full bg-blue-500" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-400 mb-1">2026-02-03 08:39:53</p>
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                <p className="text-sm font-medium text-gray-900">提交申请 <span className="font-normal text-gray-500">唐舒婷</span></p>
                <p className="text-sm text-gray-500 mt-1">发起付款申请</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Mock data for third-party transactions
const thirdPartyFlowData = [
  { id: "1", platformAccount: "admin@cbs.com", cbsAccount: "CBS001234", accountName: "TEC-AD LIMITED", transactionDate: "2026-01-29 14:32:15", valueDate: "2026-01-30", debitCredit: "贷", creditAmount: 52800.00, debitAmount: 0, currency: "CNY", balance: 1250000, counterAccount: "6228480012345678", counterName: "张三", counterBank: "招商银行", purpose: "货款", summary: "收款", bankRef: "CBS20260129001", transactionType: "转账", settlementType: "T+1", relatedCompany: "TEC001", remark: "正常收款", createTime: "2026-01-29 15:00:00", creator: "系统", flowType: "收入", isMatched: "已匹配", matchRemark: "自动匹配" },
  { id: "2", platformAccount: "paypal@tec-do.com", cbsAccount: "PP001234", accountName: "TecDo Hong Kong", transactionDate: "2026-01-28 10:15:00", valueDate: "2026-01-29", debitCredit: "借", creditAmount: 0, debitAmount: 18500.50, currency: "USD", balance: 82000, counterAccount: "wilber@gmail.com", counterName: "Wilber Gomez", counterBank: "PayPal", purpose: "付款", summary: "供应商付款", bankRef: "PP20260128001", transactionType: "转账", settlementType: "T+0", relatedCompany: "TEC002", remark: "", createTime: "2026-01-28 11:00:00", creator: "系统", flowType: "支出", isMatched: "待匹配", matchRemark: "" },
  { id: "3", platformAccount: "wanlihui@tec.com", cbsAccount: "WLH001234", accountName: "钛动科技", transactionDate: "2026-01-27 16:45:00", valueDate: "2026-01-28", debitCredit: "贷", creditAmount: 125000.00, debitAmount: 0, currency: "CNY", balance: 4200000, counterAccount: "6225880088889999", counterName: "深圳科技有限公司", counterBank: "工商银行", purpose: "服务费", summary: "平台服务费", bankRef: "WLH20260127001", transactionType: "转账", settlementType: "T+1", relatedCompany: "TEC001", remark: "", createTime: "2026-01-27 17:00:00", creator: "系统", flowType: "收入", isMatched: "已匹配", matchRemark: "手动匹配" },
  { id: "4", platformAccount: "hft@tec.com", cbsAccount: "HFT001234", accountName: "汇付天下账户", transactionDate: "2026-01-26 09:30:00", valueDate: "2026-01-27", debitCredit: "贷", creditAmount: 36200.00, debitAmount: 0, currency: "CNY", balance: 3100000, counterAccount: "6228481234567890", counterName: "广州贸易公司", counterBank: "建设银行", purpose: "货款", summary: "B2B收款", bankRef: "HFT20260126001", transactionType: "转账", settlementType: "T+1", relatedCompany: "TEC003", remark: "", createTime: "2026-01-26 10:00:00", creator: "系统", flowType: "收入", isMatched: "待匹配", matchRemark: "" },
]

// Third Party Flow Content
function ThirdPartyFlowContent() {
  const [filters, setFilters] = useState({
    account: "",
    accountName: "",
    status: "",
    createStartDate: "",
    createEndDate: "",
    transactionStartDate: "",
    transactionEndDate: "",
  })

  const statusOptions = ["全部", "待匹配", "已匹配"]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "已匹配": return "bg-green-100 text-green-700"
      case "待匹配": return "bg-yellow-100 text-yellow-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="p-6">
      {/* Filter Area */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
        <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
          <span className="font-medium">过滤条件</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">账号</label>
            <input
              type="text"
              placeholder="请输入账号"
              value={filters.account}
              onChange={(e) => setFilters({ ...filters, account: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">账户名称</label>
            <input
              type="text"
              placeholder="请输入账户名称"
              value={filters.accountName}
              onChange={(e) => setFilters({ ...filters, accountName: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">状态</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {statusOptions.map((opt) => (
                <option key={opt} value={opt === "全部" ? "" : opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">创建日期(开始)</label>
            <input
              type="date"
              value={filters.createStartDate}
              onChange={(e) => setFilters({ ...filters, createStartDate: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">创建日期(结束)</label>
            <input
              type="date"
              value={filters.createEndDate}
              onChange={(e) => setFilters({ ...filters, createEndDate: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">交易日期(开始)</label>
            <input
              type="date"
              value={filters.transactionStartDate}
              onChange={(e) => setFilters({ ...filters, transactionStartDate: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">交易日期(结束)</label>
            <input
              type="date"
              value={filters.transactionEndDate}
              onChange={(e) => setFilters({ ...filters, transactionEndDate: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="flex items-center justify-end gap-3">
          <Button variant="outline" size="sm" className="bg-transparent">重置</Button>
          <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white">搜索</Button>
          <Button variant="outline" size="sm" className="bg-transparent">导出Excel</Button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">平台登录账号</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">CBS流水账号</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">账户名称</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">交易日期时间</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">起息日期</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">借贷</th>
                <th className="text-right py-3 px-4 font-medium text-gray-600 whitespace-nowrap">贷方金额</th>
                <th className="text-right py-3 px-4 font-medium text-gray-600 whitespace-nowrap">借方金额</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">币种</th>
                <th className="text-right py-3 px-4 font-medium text-gray-600 whitespace-nowrap">账户余额</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">对方账号</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">对方户名</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">对方开户行</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">用途</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">摘要</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">银行流水号</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">创建时间</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">创建人</th>
                <th className="text-center py-3 px-4 font-medium text-gray-600 whitespace-nowrap">是否匹配</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">匹配备注</th>
              </tr>
            </thead>
            <tbody>
              {thirdPartyFlowData.map((item, index) => (
                <tr key={item.id} className={`border-b border-gray-100 hover:bg-gray-50 ${index % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}>
                  <td className="py-3 px-4 text-gray-900 whitespace-nowrap">{item.platformAccount}</td>
                  <td className="py-3 px-4 text-blue-600 whitespace-nowrap">{item.cbsAccount}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.accountName}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.transactionDate}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.valueDate}</td>
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <span className={`inline-block px-2 py-1 rounded text-xs ${item.debitCredit === "贷" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {item.debitCredit}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-green-600 whitespace-nowrap">{item.creditAmount > 0 ? item.creditAmount.toLocaleString() : "-"}</td>
                  <td className="py-3 px-4 text-right text-red-600 whitespace-nowrap">{item.debitAmount > 0 ? item.debitAmount.toLocaleString() : "-"}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.currency}</td>
                  <td className="py-3 px-4 text-right text-gray-900 font-medium whitespace-nowrap">{item.balance.toLocaleString()}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap max-w-[100px] truncate">{item.counterAccount}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.counterName}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.counterBank}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.purpose}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.summary}</td>
                  <td className="py-3 px-4 text-blue-600 whitespace-nowrap">{item.bankRef}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.createTime}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.creator}</td>
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <span className={`inline-block px-2 py-1 rounded text-xs ${getStatusColor(item.isMatched)}`}>
                      {item.isMatched}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.matchRemark || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50">
          <div className="text-sm text-gray-500">共 {thirdPartyFlowData.length} 条记录</div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">每页数量</span>
            <select className="border border-gray-300 rounded px-2 py-1 text-sm bg-white">
              <option>20</option>
              <option>50</option>
              <option>100</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}

// Mock data for card transactions
const cardTransactionData = [
  { id: "1", date: "2026-01-29 14:32:15", merchant: "Google Ads", platform: "空中云", card: "****5815", user: "SHUHAO LI", amount: 1200.00, currency: "USD", status: "支付成功" },
  { id: "2", date: "2026-01-28 10:15:00", merchant: "Facebook Ads", platform: "PayPal", card: "****3421", user: "JOHN DOE", amount: 850.50, currency: "USD", status: "支付失败" },
  { id: "3", date: "2026-01-27 16:45:00", merchant: "Amazon AWS", platform: "万里汇", card: "****7892", user: "JANE SMITH", amount: 2500.00, currency: "USD", status: "支付中" },
  { id: "4", date: "2026-01-26 09:30:00", merchant: "Alibaba Cloud", platform: "PingPong", card: "****1234", user: "MIKE WANG", amount: 680.00, currency: "CNY", status: "标记为可疑" },
]

// Mock platform transaction data for chart
const platformChartData: Record<string, Record<string, number>> = {
  "空中云": { "2025 Q1": 12500, "2025 Q2": 18200, "2025 Q3": 15800, "2025 Q4": 22400, "2026 Q1": 8500 },
  "PayPal": { "2025 Q1": 8200, "2025 Q2": 9500, "2025 Q3": 11200, "2025 Q4": 14300, "2026 Q1": 5200 },
  "万里汇": { "2025 Q1": 6500, "2025 Q2": 7800, "2025 Q3": 9200, "2025 Q4": 10500, "2026 Q1": 4200 },
  "PingPong": { "2025 Q1": 4200, "2025 Q2": 5100, "2025 Q3": 6800, "2025 Q4": 8200, "2026 Q1": 3100 },
  "连连支付": { "2025 Q1": 3800, "2025 Q2": 4500, "2025 Q3": 5200, "2025 Q4": 6800, "2026 Q1": 2500 },
  "派安盈": { "2025 Q1": 2500, "2025 Q2": 3200, "2025 Q3": 4100, "2025 Q4": 5500, "2026 Q1": 1800 },
  "汇付天下": { "2025 Q1": 1800, "2025 Q2": 2200, "2025 Q3": 2800, "2025 Q4": 3500, "2026 Q1": 1200 },
  "易宝支付": { "2025 Q1": 1200, "2025 Q2": 1500, "2025 Q3": 1800, "2025 Q4": 2200, "2026 Q1": 800 },
}

// Card Transaction Content
function CardTransactionContent() {
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    status: "",
    platforms: [] as string[],
  })
  const [showPlatformDropdown, setShowPlatformDropdown] = useState(false)
  const [chartPeriod, setChartPeriod] = useState<"年" | "季度" | "月" | "周">("季度")

  const statusOptions = ["全部", "支付成功", "支付失败", "支付中", "标记为可疑"]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "支付成功": return "bg-green-100 text-green-700"
      case "支付失败": return "bg-red-100 text-red-700"
      case "支付中": return "bg-blue-100 text-blue-700"
      case "标记为可疑": return "bg-orange-100 text-orange-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  const togglePlatform = (platform: string) => {
    setFilters(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }))
  }

  // Get periods based on selection
  const getPeriods = () => {
    switch (chartPeriod) {
      case "年": return ["2024", "2025", "2026"]
      case "季度": return ["2025 Q1", "2025 Q2", "2025 Q3", "2025 Q4", "2026 Q1"]
      case "月": return ["10月", "11月", "12月", "1月", "2月"]
      case "周": return ["第1周", "第2周", "第3周", "第4周", "第5周"]
      default: return ["2025 Q1", "2025 Q2", "2025 Q3", "2025 Q4", "2026 Q1"]
    }
  }

  const periods = getPeriods()
  const maxValue = Math.max(...platformOptions.flatMap(p => periods.map(period => platformChartData[p]?.[period] || Math.random() * 10000)))

  // Platform colors for bars
  const platformBarColors: Record<string, string> = {
    "空中云": "#8b5cf6",
    "PayPal": "#0070ba",
    "万里汇": "#f59e0b",
    "PingPong": "#10b981",
    "连连支付": "#ef4444",
    "派安盈": "#3b82f6",
    "汇付天下": "#ec4899",
    "易宝支付": "#6366f1",
  }

  // Calculate platform totals for the selected period
  const getPlatformTotals = () => {
    return platformOptions.map(platform => {
      const total = periods.reduce((sum, period) => {
        return sum + (platformChartData[platform]?.[period] || Math.floor(Math.random() * 5000 + 1000))
      }, 0)
      return { platform, total }
    }).sort((a, b) => b.total - a.total)
  }

  const platformTotals = getPlatformTotals()
  const maxTotal = Math.max(...platformTotals.map(p => p.total))

  return (
    <div className="p-6">
      {/* Platform Transaction Chart - Horizontal Bar Design */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">各平台交易情况</h3>
            <p className="text-sm text-gray-500 mt-1">按平台统计的卡片交易金额</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">统计周期</span>
            <select
              value={chartPeriod}
              onChange={(e) => setChartPeriod(e.target.value as "年" | "季度" | "月" | "周")}
              className="border border-gray-200 rounded-lg px-4 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="年">年度</option>
              <option value="季度">季度</option>
              <option value="月">月度</option>
              <option value="周">周度</option>
            </select>
          </div>
        </div>

        {/* Horizontal Bar Chart */}
        <div className="space-y-4">
          {platformTotals.map(({ platform, total }, index) => {
            const percentage = (total / maxTotal) * 100
            const color = platformBarColors[platform] || "#6b7280"
            return (
              <div key={platform} className="group">
                <div className="flex items-center gap-4">
                  {/* Rank */}
                  <div className="w-6 text-sm font-medium text-gray-400">
                    {index + 1}
                  </div>
                  {/* Platform Name */}
                  <div className="w-20 text-sm font-medium text-gray-700 truncate">
                    {platform}
                  </div>
                  {/* Bar */}
                  <div className="flex-1 h-8 bg-gray-100 rounded-lg overflow-hidden relative">
                    <div 
                      className="h-full rounded-lg transition-all duration-500 ease-out group-hover:opacity-90"
                      style={{ 
                        width: `${percentage}%`,
                        backgroundColor: color,
                      }}
                    />
                    {/* Value inside bar */}
                    <div className="absolute inset-0 flex items-center px-3">
                      <span 
                        className="text-sm font-medium"
                        style={{ color: percentage > 30 ? "#fff" : color }}
                      >
                        ${total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  {/* Percentage */}
                  <div className="w-16 text-right">
                    <span className="text-sm text-gray-500">{percentage.toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Summary */}
        <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            总计 <span className="font-semibold text-gray-900">${platformTotals.reduce((sum, p) => sum + p.total, 0).toLocaleString()}</span> USD
          </div>
          <div className="text-xs text-gray-400">
            {chartPeriod === "季度" ? "2025 Q1 - 2026 Q1" : chartPeriod === "年" ? "2024 - 2026" : chartPeriod === "月" ? "2025/10 - 2026/02" : "最近5周"}
          </div>
        </div>
      </div>

      {/* Filter Area */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
        <div className="flex flex-wrap items-center gap-4">
          {/* Date Range */}
          <div className="flex items-center gap-2">
            <input
              type="date"
              placeholder="起始日期"
              value={filters.startDate}
              onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-gray-400">-</span>
            <input
              type="date"
              placeholder="结束日期"
              value={filters.endDate}
              onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Status */}
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {statusOptions.map((opt) => (
              <option key={opt} value={opt === "全部" ? "" : opt}>{opt === "全部" ? "状态" : opt}</option>
            ))}
          </select>

          {/* Platform Multi-select */}
          <div className="relative">
            <button
              onClick={() => setShowPlatformDropdown(!showPlatformDropdown)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center gap-2"
            >
              <span>{filters.platforms.length > 0 ? `已选${filters.platforms.length}个平台` : "平台"}</span>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </button>
            {showPlatformDropdown && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-20 min-w-[160px]">
                {platformOptions.map((platform) => (
                  <label key={platform} className="flex items-center px-3 py-2 hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.platforms.includes(platform)}
                      onChange={() => togglePlatform(platform)}
                      className="mr-2 rounded border-gray-300"
                    />
                    <span className="text-sm">{platform}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">日期</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">商家</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">平台</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">卡片</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">用户</th>
                <th className="text-right py-3 px-4 font-medium text-gray-600 whitespace-nowrap">金额</th>
                <th className="text-center py-3 px-4 font-medium text-gray-600 whitespace-nowrap">状态</th>
              </tr>
            </thead>
            <tbody>
              {cardTransactionData.length > 0 ? cardTransactionData.map((item, index) => (
                <tr key={item.id} className={`border-b border-gray-100 hover:bg-gray-50 ${index % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.date}</td>
                  <td className="py-3 px-4 text-gray-900 whitespace-nowrap">{item.merchant}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.platform}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.card}</td>
                  <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.user}</td>
                  <td className="py-3 px-4 text-right text-gray-900 font-medium whitespace-nowrap">{item.currency === "USD" ? "$" : "¥"}{item.amount.toLocaleString()}</td>
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <span className={`inline-block px-2 py-1 rounded text-xs ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={7} className="py-16 text-center">
                    <div className="flex flex-col items-center justify-center text-gray-400">
                      <div className="h-20 w-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                        <FileText className="h-10 w-10 text-gray-300" />
                      </div>
                      <p className="text-base">没有交易记录</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// Mock data for cards
const cardListData = [
  { id: "1", cardNumber: "****5815", cardType: "企业卡", user: "SHUHAO LI", monthlySpending: 0, monthlyLimit: 100000, currency: "HKD", platform: "空中云", expiry: "36个月", nickname: "市场推广卡" },
  { id: "2", cardNumber: "****3421", cardType: "企业卡", user: "JOHN DOE", monthlySpending: 25000, monthlyLimit: 50000, currency: "USD", platform: "PayPal", expiry: "24个月", nickname: "广告投放卡" },
  { id: "3", cardNumber: "****7892", cardType: "企业卡", user: "JANE SMITH", monthlySpending: 8500, monthlyLimit: 30000, currency: "HKD", platform: "万里汇", expiry: "12个月", nickname: "软件订阅卡" },
]

// Card Detail Content
function CardDetailContent({ onCreateCard, cards, onViewCard }: { onCreateCard: () => void, cards?: typeof cardListData, onViewCard: (card: typeof cardListData[0]) => void }) {
  const [searchText, setSearchText] = useState("")
  const cardData = cards || cardListData

  return (
    <div className="p-6">
      {/* Header with Create Button */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">卡片明细</h2>
        <Button onClick={onCreateCard} className="bg-blue-500 hover:bg-blue-600 text-white">
          创建新卡
        </Button>
      </div>

      {/* Search and Filter Area */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
        {/* Search Input */}
        <div className="mb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="使用卡片别名、卡片尾号后4位数字、持卡人姓名或卡片联系人进行搜索"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full border border-gray-300 rounded-md pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap items-center gap-3">
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">卡片类型</option>
            <option value="企业卡">企业卡</option>
            <option value="个人卡">个人卡</option>
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">月度支出由 HKD 展示</option>
            <option value="USD">USD</option>
            <option value="CNY">CNY</option>
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">使用额度</option>
            <option value="0-25">0-25%</option>
            <option value="25-50">25-50%</option>
            <option value="50-75">50-75%</option>
            <option value="75-100">75-100%</option>
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">状态</option>
            <option value="active">启用</option>
            <option value="inactive">停用</option>
          </select>
        </div>
      </div>

      {/* Card List Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">
                  <input type="checkbox" className="rounded border-gray-300 mr-2" />
                  卡片管理
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">用户</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">
                  卡片支出
                  <span className="text-gray-400 font-normal ml-1">每月, HKD</span>
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">
                  使用额度
                  <span className="text-gray-400 font-normal ml-1">每月, HKD</span>
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">平台</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 whitespace-nowrap">有效期</th>
                <th className="text-center py-3 px-4 font-medium text-gray-600 whitespace-nowrap">操作</th>
              </tr>
            </thead>
            <tbody>
              {cardData.map((card, index) => {
                const usagePercent = (card.monthlySpending / card.monthlyLimit) * 100
                return (
                  <tr key={card.id} className={`border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${index % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`} onClick={() => onViewCard(card)}>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" className="rounded border-gray-300" onClick={(e) => e.stopPropagation()} />
                        {/* Card Visual */}
                        <div className="w-16 h-10 bg-gradient-to-br from-gray-700 to-gray-900 rounded-md flex items-center justify-center relative overflow-hidden">
                          <span className="text-white text-[8px] absolute top-1 left-1">VIRTUAL</span>
                          <span className="text-white text-[6px] absolute bottom-1 right-1">VISA</span>
                        </div>
                        <div>
                          <div className="text-xs text-gray-400">****</div>
                          <div className="text-blue-600 text-sm font-medium">{card.cardType} {card.cardNumber}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-900 whitespace-nowrap">{card.user}</td>
                    <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{card.monthlySpending.toLocaleString()} {card.currency}</td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-600">{usagePercent.toFixed(0)}%</span>
                        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-green-500 rounded-full transition-all"
                            style={{ width: `${usagePercent}%` }}
                          />
                        </div>
                        <span className="text-gray-600">{card.monthlyLimit.toLocaleString()} {card.currency}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{card.platform}</td>
                    <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{card.expiry}</td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                          <circle cx="12" cy="6" r="2" />
                          <circle cx="12" cy="12" r="2" />
                          <circle cx="12" cy="18" r="2" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2">
            <button className="px-2 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100 disabled:opacity-50" disabled>{"<<"}</button>
            <button className="px-2 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100 disabled:opacity-50" disabled>{"<"}</button>
            <span className="text-sm text-gray-600 px-2">1</span>
            <button className="px-2 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">{">"}</button>
            <button className="px-2 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">{">>"}</button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">每页展示数量</span>
            <select className="border border-gray-300 rounded px-2 py-1 text-sm bg-white">
              <option>20</option>
              <option>50</option>
              <option>100</option>
            </select>
            <span className="text-sm text-gray-500">第 1 到 {cardData.length} 条 (共{cardData.length}条)</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// Create Card Content
function CreateCardContent({ onBack, onCardCreated }: { onBack: () => void, onCardCreated: (card: typeof cardListData[0]) => void }) {
  const [selectedPlatform, setSelectedPlatform] = useState("")
  const [formData, setFormData] = useState({
    cardContact: "",
    cardPurpose: "",
    cardNickname: "",
    isOneTimeCard: false,
    limitAmount: "",
    limitCurrency: "HKD",
    limitFrequency: "每月",
    startDate: "",
    endDate: "",
    merchantLimit: "",
    categoryLimit: "",
    transactionLimit: "500000",
    allowInternational: true,
    allowOnline: true,
  })

  const handleCreate = () => {
    if (!selectedPlatform || selectedPlatform !== "空中云") return
    
    const newCard = {
      id: Date.now().toString(),
      cardNumber: `****${Math.floor(1000 + Math.random() * 9000)}`,
      cardType: "企业卡",
      user: formData.cardContact || "NEW USER",
      monthlySpending: 0,
      monthlyLimit: Number(formData.limitAmount) || 100000,
      currency: formData.limitCurrency,
      platform: selectedPlatform,
      expiry: "36个月",
      nickname: formData.cardNickname || "新卡片",
    }
    onCardCreated(newCard)
    onBack()
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-md">
          <ChevronRight className="h-5 w-5 text-gray-600 rotate-180" />
        </button>
        <h2 className="text-xl font-semibold text-gray-900">创建新卡</h2>
      </div>

      {/* Platform Selection - Card Grid */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
        <label className="block text-base font-semibold text-gray-900 mb-1">选择平台</label>
        <p className="text-gray-500 text-sm mb-5">请选择您要创建卡片的平台</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {platformOptions.map((platform) => {
            const style = platformStyles[platform] || { color: "#6b7280", bgColor: "#f3f4f6", icon: platform[0] }
            const isSelected = selectedPlatform === platform
            return (
              <button
                key={platform}
                onClick={() => setSelectedPlatform(platform)}
                className={`relative flex flex-col items-center p-5 rounded-xl border-2 transition-all duration-200 ${
                  isSelected 
                    ? "border-blue-500 bg-blue-50 shadow-md" 
                    : "border-gray-200 hover:border-gray-300 hover:shadow-sm bg-white"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2">
                    <svg className="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
                <div 
                  className="h-12 w-12 rounded-xl flex items-center justify-center text-lg font-bold mb-3"
                  style={{ backgroundColor: style.bgColor, color: style.color }}
                >
                  {style.icon}
                </div>
                <span className={`text-sm font-medium ${isSelected ? "text-blue-700" : "text-gray-700"}`}>
                  {platform}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Form Content based on selected platform */}
      {selectedPlatform === "空中云" ? (
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          {/* Card Type - with card preview inline */}
          <div className="mb-6">
            <h3 className="text-base font-semibold text-gray-900 mb-3">卡片类型</h3>
            <div className="flex gap-6">
              {/* Card Type Info */}
              <div className="flex-1 border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-medium text-gray-900">公司卡</span>
                    <span className="ml-2 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">虚拟</span>
                  </div>
                  <button className="text-blue-600 text-sm">更改</button>
                </div>
                <p className="text-gray-500 text-sm mt-2">用于市场营销活动、软件订阅和供应商付款。最多可与3位卡片联系人共享。</p>
              </div>
              {/* Card Preview */}
              <div className="w-52 shrink-0">
                <div className="bg-gradient-to-br from-purple-900 to-purple-700 rounded-xl p-4 text-white shadow-lg aspect-[1.6/1]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] opacity-80">VIRTUAL</span>
                    <span className="text-xs font-bold">Airwallex</span>
                  </div>
                  <div className="mb-4">
                    <span className="text-xs opacity-80">Sandbox Business</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-wider">VISA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Company Card Info */}
          <div className="mb-6">
            <h3 className="text-base font-semibold text-gray-900 mb-3">公司卡信息</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">卡片联系人 <span className="text-gray-400">(最多选择 3 位用户)</span></label>
                  <input
                    type="text"
                    placeholder="按名称或邮箱搜索"
                    value={formData.cardContact}
                    onChange={(e) => setFormData({ ...formData, cardContact: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">卡片用途</label>
                  <select
                    value={formData.cardPurpose}
                    onChange={(e) => setFormData({ ...formData, cardPurpose: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">选择用途</option>
                    <option value="marketing">市场营销</option>
                    <option value="software">软件订阅</option>
                    <option value="supplier">供应商付款</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">卡片昵称</label>
                  <input
                    type="text"
                    placeholder="添加名称"
                    value={formData.cardNickname}
                    onChange={(e) => setFormData({ ...formData, cardNickname: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Card Limit */}
            <div className="mb-6">
              <h3 className="text-base font-semibold text-gray-900 mb-3">卡片限额</h3>
              <label className="flex items-center gap-2 mb-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isOneTimeCard}
                  onChange={(e) => setFormData({ ...formData, isOneTimeCard: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <span className="text-sm text-gray-700">一次性卡</span>
              </label>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <label className="block text-sm text-gray-700 mb-1">金额</label>
                  <div className="flex">
                    <input
                      type="text"
                      placeholder="输入金额"
                      value={formData.limitAmount}
                      onChange={(e) => setFormData({ ...formData, limitAmount: e.target.value })}
                      className="flex-1 border border-gray-300 rounded-l-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <select
                      value={formData.limitCurrency}
                      onChange={(e) => setFormData({ ...formData, limitCurrency: e.target.value })}
                      className="border border-l-0 border-gray-300 rounded-r-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="HKD">HKD</option>
                      <option value="USD">USD</option>
                      <option value="CNY">CNY</option>
                    </select>
                  </div>
                </div>
                <div className="w-32">
                  <label className="block text-sm text-gray-700 mb-1">频率</label>
                  <select
                    value={formData.limitFrequency}
                    onChange={(e) => setFormData({ ...formData, limitFrequency: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="每月">每月</option>
                    <option value="每周">每周</option>
                    <option value="每日">每日</option>
                  </select>
                </div>
              </div>
              <button className="flex items-center gap-1 text-blue-600 text-sm mt-3 hover:underline">
                <span>+</span> 额外限额
              </button>
            </div>

            {/* Advanced Controls */}
            <div className="mb-6">
              <button className="flex items-center gap-2 text-blue-600 text-sm font-medium">
                高级控制 <ChevronDown className="h-4 w-4" />
              </button>
              <div className="mt-4 space-y-4">
                {/* Date Limit */}
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">日期限制</h4>
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <label className="block text-xs text-gray-500 mb-1">开始日期</label>
                      <input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs text-gray-500 mb-1">结束日期</label>
                      <input
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Merchant and Category Control */}
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">商户和类别控制</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">限制为特定商户</label>
                      <input
                        type="text"
                        placeholder="输入以搜索商户"
                        value={formData.merchantLimit}
                        onChange={(e) => setFormData({ ...formData, merchantLimit: e.target.value })}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">限制为特定类别</label>
                      <select
                        value={formData.categoryLimit}
                        onChange={(e) => setFormData({ ...formData, categoryLimit: e.target.value })}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">输入以搜索类别</option>
                        <option value="advertising">广告</option>
                        <option value="software">软件</option>
                        <option value="travel">差旅</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Transaction Limit */}
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">交易限额</h4>
                  <div className="flex">
                    <input
                      type="text"
                      value={formData.transactionLimit}
                      onChange={(e) => setFormData({ ...formData, transactionLimit: e.target.value })}
                      className="flex-1 border border-gray-300 rounded-l-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="border border-l-0 border-gray-300 rounded-r-md px-3 py-2 text-sm bg-gray-50 text-gray-500">HKD</span>
                  </div>
                </div>

                {/* Transaction Type */}
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">交易类型</h4>
                  <div className="space-y-2">
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm text-gray-700">国际交易</span>
                      <button
                        onClick={() => setFormData({ ...formData, allowInternational: !formData.allowInternational })}
                        className={`w-10 h-6 rounded-full transition-colors ${formData.allowInternational ? "bg-blue-500" : "bg-gray-300"}`}
                      >
                        <span className={`block w-4 h-4 bg-white rounded-full shadow transform transition-transform ${formData.allowInternational ? "translate-x-5" : "translate-x-1"}`} />
                      </button>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm text-gray-700">在线交易</span>
                      <button
                        onClick={() => setFormData({ ...formData, allowOnline: !formData.allowOnline })}
                        className={`w-10 h-6 rounded-full transition-colors ${formData.allowOnline ? "bg-blue-500" : "bg-gray-300"}`}
                      >
                        <span className={`block w-4 h-4 bg-white rounded-full shadow transform transition-transform ${formData.allowOnline ? "translate-x-5" : "translate-x-1"}`} />
                      </button>
                    </label>
                  </div>
                </div>
              </div>
            </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <Button variant="outline" onClick={onBack} className="bg-transparent">取消</Button>
            <Button onClick={handleCreate} className="bg-blue-500 hover:bg-blue-600 text-white">创建卡片</Button>
          </div>
        </div>
      ) : selectedPlatform ? (
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
          <div className="text-gray-400 text-lg">{selectedPlatform} 平台</div>
          <p className="text-gray-300 mt-2">功能开发中...</p>
        </div>
      ) : null}
    </div>
  )
}

// Mock data for card spending
const cardSpendingData = [
  { id: "1", date: "2026-01-29 14:32:15", merchant: "Google Ads", amount: 1200.00, currency: "HKD", status: "支付成功" },
  { id: "2", date: "2026-01-28 10:15:00", merchant: "Facebook Ads", amount: 850.50, currency: "HKD", status: "支付失败" },
  { id: "3", date: "2026-01-27 16:45:00", merchant: "Amazon AWS", amount: 2500.00, currency: "HKD", status: "支付中" },
  { id: "4", date: "2026-01-26 09:30:00", merchant: "Alibaba Cloud", amount: 680.00, currency: "HKD", status: "标记为可疑" },
]

// Card Detail View Content
function CardDetailViewContent({ card, onBack }: { card: typeof cardListData[0], onBack: () => void }) {
  const [chartPeriod, setChartPeriod] = useState<"年" | "月" | "周">("月")
  const [spendingFilters, setSpendingFilters] = useState({
    startDate: "",
    endDate: "",
    status: "",
    currency: "",
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "支付成功": return "bg-green-100 text-green-700"
      case "支付失败": return "bg-red-100 text-red-700"
      case "支付中": return "bg-blue-100 text-blue-700"
      case "标记为可疑": return "bg-orange-100 text-orange-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  const usagePercent = (card.monthlySpending / card.monthlyLimit) * 100

  // Get chart data based on period
  const getChartData = () => {
    switch (chartPeriod) {
      case "年":
        return [
          { label: "2023", value: 45000 },
          { label: "2024", value: 72000 },
          { label: "2025", value: 58000 },
          { label: "2026", value: 12000 },
        ]
      case "月":
        return [
          { label: "2025 3月", value: 0 },
          { label: "4月", value: 5200 },
          { label: "5月", value: 8300 },
          { label: "6月", value: 2100 },
          { label: "7月", value: 15200 },
          { label: "8月", value: 3400 },
          { label: "9月", value: 0 },
          { label: "10月", value: 12500 },
          { label: "11月", value: 4800 },
          { label: "12月", value: 0 },
          { label: "2026 1月", value: 8200 },
          { label: "2月", value: 0 },
        ]
      case "周":
        return [
          { label: "第1周", value: 2500 },
          { label: "第2周", value: 3200 },
          { label: "第3周", value: 1800 },
          { label: "第4周", value: 4500 },
          { label: "第5周", value: 2100 },
        ]
      default:
        return []
    }
  }

  const chartData = getChartData()
  const maxValue = Math.max(...chartData.map(d => d.value), 2000)

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-md">
          <ChevronRight className="h-5 w-5 text-gray-600 rotate-180" />
        </button>
        <h2 className="text-xl font-semibold text-gray-900">卡片尾号{card.cardNumber.replace("****", "")}</h2>
      </div>

      <div className="flex gap-6">
        {/* Left Column - Card Details */}
        <div className="w-80 shrink-0">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            {/* Card Header with Dropdown */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">卡片尾号{card.cardNumber.replace("****", "")}</h3>
              <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                管理卡片
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            {/* Card Visual */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl p-4 mb-4 relative overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] text-gray-500">虚拟卡</span>
                <span className="text-xs font-bold text-gray-700">Airwallex</span>
              </div>
              <div className="mb-4">
                <p className="text-sm text-gray-700">Sandbox Business</p>
                <p className="text-sm text-gray-900 font-medium mt-1">**** {card.cardNumber.replace("****", "")}</p>
              </div>
              <div className="flex items-center justify-end">
                <span className="text-xs font-bold text-gray-700">VISA</span>
                <span className="text-[8px] text-gray-500 ml-1">Commercial</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mb-6">
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-blue-200 rounded-lg text-blue-600 text-sm hover:bg-blue-50">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                显示卡片详情
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-blue-200 rounded-lg text-blue-600 text-sm hover:bg-blue-50">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                冻结卡片
              </button>
            </div>

            {/* Card Info Fields */}
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3">
                <p className="text-xs text-gray-500 mb-1">卡片别名</p>
                <p className="text-sm text-gray-400">****</p>
              </div>
              <div className="border-b border-gray-100 pb-3">
                <p className="text-xs text-gray-500 mb-1">卡片类型</p>
                <p className="text-sm text-gray-900">{card.cardType}</p>
              </div>
              <div className="border-b border-gray-100 pb-3">
                <p className="text-xs text-gray-500 mb-1">卡片状态</p>
                <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs rounded">活跃</span>
              </div>
              <div className="border-b border-gray-100 pb-3">
                <p className="text-xs text-gray-500 mb-1">卡片用途</p>
                <p className="text-sm text-gray-900">营销费用</p>
              </div>
              <div className="border-b border-gray-100 pb-3">
                <p className="text-xs text-gray-500 mb-1">卡片联系人</p>
                <p className="text-sm text-gray-900 underline">{card.user}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">账单地址</p>
                <p className="text-sm text-gray-900">30323, 香港特别行政区</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Card Control & Spending */}
        <div className="flex-1 space-y-4">
          {/* Card Control */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">卡片管控</h3>
                <p className="text-xs text-gray-500 mt-1">限额重置于次日 8:00 早上 UTC+8</p>
              </div>
              <button className="flex items-center gap-1 px-3 py-1.5 border border-blue-200 rounded-lg text-blue-600 text-sm hover:bg-blue-50">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
                更改
              </button>
            </div>

            {/* Monthly Limit Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm text-gray-500">每月</p>
                  <p className="text-xs text-gray-400">于2月28日重置</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">{card.monthlySpending.toLocaleString()} {card.currency}</span>
                    <span className="text-gray-400"> / {card.monthlyLimit.toLocaleString()}</span>
                  </p>
                  <p className="text-sm text-gray-500">{usagePercent.toFixed(0)}%</p>
                </div>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-purple-500 rounded-full transition-all"
                  style={{ width: `${usagePercent}%` }}
                />
              </div>
            </div>

            {/* Control Details */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">交易限额</p>
                <p className="text-sm text-gray-900 font-medium">500,000.00 {card.currency}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">日期限制</p>
                <p className="text-sm text-gray-900">无</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">交易类型</p>
                <p className="text-sm text-gray-900">已启用 2 种</p>
              </div>
            </div>
          </div>

          {/* Card Spending */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-semibold text-gray-900 mb-4">卡片支出</h3>
            
            {/* Total Spending */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs text-gray-500">过去12个月总支出</p>
                <p className="text-2xl font-bold text-gray-900">{card.monthlySpending.toLocaleString()} {card.currency}</p>
                <p className="text-xs text-gray-400">最近更新</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">按</span>
                <select 
                  value={chartPeriod}
                  onChange={(e) => setChartPeriod(e.target.value as "年" | "月" | "周")}
                  className="border border-gray-300 rounded-md px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="年">每年</option>
                  <option value="月">每月</option>
                  <option value="周">每周</option>
                </select>
                <span className="text-sm text-gray-500">显示</span>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="mb-6">
              {/* Y-axis and chart area */}
              <div className="flex">
                {/* Y-axis labels */}
                <div className="w-12 flex flex-col justify-between h-44 text-xs text-gray-400 pr-2 text-right">
                  <span>{maxValue.toLocaleString()}</span>
                  <span>{Math.round(maxValue * 0.75).toLocaleString()}</span>
                  <span>{Math.round(maxValue * 0.5).toLocaleString()}</span>
                  <span>{Math.round(maxValue * 0.25).toLocaleString()}</span>
                  <span>0</span>
                </div>
                {/* Chart grid and bars */}
                <div className="flex-1 relative">
                  {/* Grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                    <div className="border-b border-gray-100" />
                    <div className="border-b border-gray-100" />
                    <div className="border-b border-gray-100" />
                    <div className="border-b border-gray-100" />
                    <div className="border-b border-gray-200" />
                  </div>
                  {/* Bars */}
                  <div className="flex items-end justify-between gap-2 h-44 relative z-10">
                    {chartData.map((item, index) => (
                      <div key={index} className="flex-1 flex flex-col items-center group">
                        <div className="relative w-full flex justify-center">
                          {/* Tooltip */}
                          <div className="absolute bottom-full mb-1 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-20">
                            {item.label}: {item.value.toLocaleString()} {card.currency}
                          </div>
                          {/* Bar */}
                          <div 
                            className="w-8 bg-purple-400 rounded-t transition-all hover:bg-purple-500 cursor-pointer"
                            style={{ height: `${(item.value / maxValue) * 176}px`, minHeight: item.value > 0 ? "4px" : "0" }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* X-axis labels */}
              <div className="flex ml-12 mt-2">
                {chartData.map((item, index) => (
                  <span key={index} className="flex-1 text-xs text-gray-400 text-center truncate px-1">
                    {item.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Spending Filters */}
            <div className="flex flex-wrap items-center gap-3 mb-4 pb-4 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <input
                  type="date"
                  placeholder="起始日期"
                  value={spendingFilters.startDate}
                  onChange={(e) => setSpendingFilters({ ...spendingFilters, startDate: e.target.value })}
                  className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="date"
                  placeholder="结束日期"
                  value={spendingFilters.endDate}
                  onChange={(e) => setSpendingFilters({ ...spendingFilters, endDate: e.target.value })}
                  className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <select
                value={spendingFilters.status}
                onChange={(e) => setSpendingFilters({ ...spendingFilters, status: e.target.value })}
                className="border border-gray-300 rounded-md px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">状态</option>
                <option value="支付成功">支付成功</option>
                <option value="支付失败">支付失败</option>
                <option value="支付中">支付中</option>
                <option value="标记为可疑">标记为可疑</option>
              </select>
              <select
                value={spendingFilters.currency}
                onChange={(e) => setSpendingFilters({ ...spendingFilters, currency: e.target.value })}
                className="border border-gray-300 rounded-md px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">币种</option>
                <option value="HKD">HKD</option>
                <option value="USD">USD</option>
                <option value="CNY">CNY</option>
              </select>
            </div>

            {/* Spending Table */}
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 font-medium text-gray-600">日期</th>
                  <th className="text-left py-2 font-medium text-gray-600">商家</th>
                  <th className="text-right py-2 font-medium text-gray-600">金额</th>
                  <th className="text-center py-2 font-medium text-gray-600">状态</th>
                </tr>
              </thead>
              <tbody>
                {cardSpendingData.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 text-gray-600">{item.date}</td>
                    <td className="py-3 text-gray-900">{item.merchant}</td>
                    <td className="py-3 text-right text-gray-900">{item.amount.toLocaleString()} {item.currency}</td>
                    <td className="py-3 text-center">
                      <span className={`inline-block px-2 py-1 rounded text-xs ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

// Mock data for forex exchanges with platform and transaction ID
const forexExchangeData = [
  { id: "C260203-LFZL3T9", transactionId: "TXN20260203001", platform: "空中云", settlementDate: "2026-02-03", status: "已结汇", exchangeRate: 7.83043, sellAmount: 1000.00, sellCurrency: "HKD", buyAmount: 127.71, buyCurrency: "USD", createDate: "2026-02-03" },
  { id: "C260202-KGHT8P2", transactionId: "TXN20260202001", platform: "PayPal", settlementDate: "2026-02-02", status: "已结汇", exchangeRate: 7.82150, sellAmount: 5000.00, sellCurrency: "HKD", buyAmount: 639.26, buyCurrency: "USD", createDate: "2026-02-02" },
  { id: "C260201-MNPQ5R7", transactionId: "TXN20260201001", platform: "万里汇", settlementDate: "2026-02-01", status: "处理中", exchangeRate: 7.81500, sellAmount: 10000.00, sellCurrency: "CNY", buyAmount: 1279.59, buyCurrency: "USD", createDate: "2026-02-01" },
  { id: "C260131-WXYZ2A4", transactionId: "TXN20260131001", platform: "PingPong", settlementDate: "2026-01-31", status: "已结汇", exchangeRate: 0.12805, sellAmount: 2000.00, sellCurrency: "USD", buyAmount: 15622.80, buyCurrency: "CNY", createDate: "2026-01-31" },
  { id: "C260130-BCDE9F1", transactionId: "TXN20260130001", platform: "连连支付", settlementDate: "2026-01-30", status: "已取消", exchangeRate: 7.80200, sellAmount: 3000.00, sellCurrency: "HKD", buyAmount: 384.52, buyCurrency: "USD", createDate: "2026-01-30" },
]

const currencyOptions = ["USD", "CNY", "HKD", "EUR", "GBP", "JPY"]

// Platform exchange rates (CNY to USD)
const platformExchangeRates: Record<string, { rate: number, updateTime: string }> = {
  "空中云": { rate: 7.2456, updateTime: "18:11:01" },
  "PayPal": { rate: 7.2512, updateTime: "18:10:45" },
  "万里汇": { rate: 7.2398, updateTime: "18:11:05" },
  "PingPong": { rate: 7.2489, updateTime: "18:10:58" },
  "连连支付": { rate: 7.2534, updateTime: "18:11:02" },
  "派安盈": { rate: 7.2478, updateTime: "18:10:52" },
  "汇付天下": { rate: 7.2567, updateTime: "18:11:00" },
  "易宝支付": { rate: 7.2445, updateTime: "18:10:55" },
}

// Currency flags
const currencyFlags: Record<string, string> = {
  "CNY": "🇨🇳",
  "USD": "🇺🇸",
  "HKD": "🇭🇰",
  "EUR": "🇪🇺",
  "GBP": "🇬🇧",
  "JPY": "🇯🇵",
}

// Forex Detail Content
function ForexDetailContent({ onCreateForex }: { onCreateForex: () => void }) {
  const [searchText, setSearchText] = useState("")
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    status: "",
    sellCurrency: "",
    buyCurrency: "",
    platform: "",
  })

  const statusOptions = ["全部", "已结汇", "处理中", "已取消"]

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "已结汇": return "bg-green-100 text-green-700 border-green-200"
      case "处理中": return "bg-blue-100 text-blue-700 border-blue-200"
      case "已取消": return "bg-gray-100 text-gray-500 border-gray-200"
      default: return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="p-6">
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">换汇</h2>
          <Button onClick={onCreateForex} className="bg-purple-600 hover:bg-purple-700 text-white">
            新建换汇
          </Button>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-1 relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="搜索条件 换汇编号, 订单号 或 交易编号"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            导出
          </button>
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          {/* Date Range */}
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border-r border-gray-200">
              <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <input
              type="date"
              placeholder="创建起始日期"
              value={filters.startDate}
              onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
              className="px-3 py-2 text-sm border-none focus:outline-none focus:ring-0 bg-transparent"
            />
            <input
              type="date"
              placeholder="创建结束日期"
              value={filters.endDate}
              onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
              className="px-3 py-2 text-sm border-l border-gray-200 focus:outline-none focus:ring-0 bg-transparent"
            />
          </div>

          {/* Status */}
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border-r border-gray-200">
              <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="px-3 py-2 text-sm border-none focus:outline-none focus:ring-0 bg-transparent pr-8 appearance-none cursor-pointer"
            >
              <option value="">状态</option>
              {statusOptions.map((opt) => (
                <option key={opt} value={opt === "全部" ? "" : opt}>{opt}</option>
              ))}
            </select>
            <ChevronDown className="h-4 w-4 text-gray-400 -ml-6 mr-2 pointer-events-none" />
          </div>

          {/* Platform Filter */}
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border-r border-gray-200">
              <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <select
              value={filters.platform}
              onChange={(e) => setFilters({ ...filters, platform: e.target.value })}
              className="px-3 py-2 text-sm border-none focus:outline-none focus:ring-0 bg-transparent pr-8 appearance-none cursor-pointer"
            >
              <option value="">平台</option>
              {platformOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <ChevronDown className="h-4 w-4 text-gray-400 -ml-6 mr-2 pointer-events-none" />
          </div>

          {/* Sell Currency */}
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border-r border-gray-200">
              <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <select
              value={filters.sellCurrency}
              onChange={(e) => setFilters({ ...filters, sellCurrency: e.target.value })}
              className="px-3 py-2 text-sm border-none focus:outline-none focus:ring-0 bg-transparent pr-8 appearance-none cursor-pointer"
            >
              <option value="">卖出币种</option>
              {currencyOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <ChevronDown className="h-4 w-4 text-gray-400 -ml-6 mr-2 pointer-events-none" />
          </div>

          {/* Buy Currency */}
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border-r border-gray-200">
              <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <select
              value={filters.buyCurrency}
              onChange={(e) => setFilters({ ...filters, buyCurrency: e.target.value })}
              className="px-3 py-2 text-sm border-none focus:outline-none focus:ring-0 bg-transparent pr-8 appearance-none cursor-pointer"
            >
              <option value="">买入币种</option>
              {currencyOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <ChevronDown className="h-4 w-4 text-gray-400 -ml-6 mr-2 pointer-events-none" />
          </div>
        </div>

        {/* Table */}
        <div className="border-t border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-4 px-2 font-medium text-gray-600">交割日期</th>
                <th className="text-left py-4 px-2 font-medium text-gray-600">状态</th>
                <th className="text-left py-4 px-2 font-medium text-gray-600">平台</th>
                <th className="text-left py-4 px-2 font-medium text-gray-600">交易汇率</th>
                <th className="text-right py-4 px-2 font-medium text-gray-600">卖出金额</th>
                <th className="text-right py-4 px-2 font-medium text-gray-600">买入金额</th>
                <th className="text-left py-4 px-2 font-medium text-gray-600">交易编号</th>
                <th className="text-left py-4 px-2 font-medium text-gray-600">换汇编号</th>
                <th className="text-left py-4 px-2 font-medium text-gray-600">创建日期</th>
              </tr>
            </thead>
            <tbody>
              {forexExchangeData.map((item) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                  <td className="py-4 px-2 text-gray-900">{item.settlementDate}</td>
                  <td className="py-4 px-2">
                    <span className={`inline-block px-3 py-1 rounded border text-xs font-medium ${getStatusStyle(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 px-2 text-gray-900">{item.platform}</td>
                  <td className="py-4 px-2 text-gray-900 font-medium">{item.exchangeRate}</td>
                  <td className="py-4 px-2 text-right text-gray-900">
                    {item.sellAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })} {item.sellCurrency}
                  </td>
                  <td className="py-4 px-2 text-right text-gray-900">
                    {item.buyAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })} {item.buyCurrency}
                  </td>
                  <td className="py-4 px-2 text-gray-600 font-mono text-xs">{item.transactionId}</td>
                  <td className="py-4 px-2 text-gray-600 font-mono text-xs">{item.id}</td>
                  <td className="py-4 px-2 text-gray-600">{item.createDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty state if no data */}
        {forexExchangeData.length === 0 && (
          <div className="py-16 text-center">
            <div className="flex flex-col items-center justify-center text-gray-400">
              <div className="h-20 w-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <DollarSign className="h-10 w-10 text-gray-300" />
              </div>
              <p className="text-base">暂无换汇记录</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Extended currency list
const allCurrencyOptions = ["USD", "CNY", "HKD", "GBP", "EUR", "IDR", "THB", "MYR", "SGD", "JPY", "RUB", "KRW", "TWD", "AUD", "VND", "MXN", "PHP"]

// Extended currency flags
const allCurrencyFlags: Record<string, string> = {
  "CNY": "CN",
  "USD": "US",
  "HKD": "HK",
  "EUR": "EU",
  "GBP": "GB",
  "JPY": "JP",
  "IDR": "ID",
  "THB": "TH",
  "MYR": "MY",
  "SGD": "SG",
  "RUB": "RU",
  "KRW": "KR",
  "TWD": "TW",
  "AUD": "AU",
  "VND": "VN",
  "MXN": "MX",
  "PHP": "PH",
}

// Generate exchange rates for all platform-currency pairs
const generatePlatformRates = (sellCurrency: string, buyCurrency: string) => {
  const baseRates: Record<string, Record<string, number>> = {
    "USD-CNY": { "空中云": 7.2456, "PayPal": 7.2512, "万里汇": 7.2398, "PingPong": 7.2489, "连连支付": 7.2534, "派安盈": 7.2478, "汇付天下": 7.2567, "易宝支付": 7.2445 },
    "CNY-USD": { "空中云": 0.1380, "PayPal": 0.1379, "万里汇": 0.1382, "PingPong": 0.1380, "连连支付": 0.1378, "派安盈": 0.1380, "汇付天下": 0.1378, "易宝支付": 0.1381 },
    "USD-HKD": { "空中云": 7.8305, "PayPal": 7.8298, "万里汇": 7.8312, "PingPong": 7.8295, "连连支付": 7.8320, "派安盈": 7.8308, "汇付天下": 7.8315, "易宝支付": 7.8302 },
    "HKD-USD": { "空中云": 0.1277, "PayPal": 0.1278, "万里汇": 0.1277, "PingPong": 0.1278, "连连支付": 0.1277, "派安盈": 0.1277, "汇付天下": 0.1277, "易宝支付": 0.1278 },
  }
  const key = `${sellCurrency}-${buyCurrency}`
  if (baseRates[key]) return baseRates[key]
  // Generate random rates for other pairs
  const rates: Record<string, number> = {}
  platformOptions.forEach(p => {
    rates[p] = 1 + Math.random() * 0.1
  })
  return rates
}

// Unified Create Forex Component
function CreateForexContent({ onBack, onComplete }: { onBack: () => void, onComplete: () => void }) {
  const [step, setStep] = useState<"input" | "confirm" | "success">("input")
  const [sellCurrency, setSellCurrency] = useState("CNY")
  const [buyCurrency, setBuyCurrency] = useState("USD")
  const [sellAmount, setSellAmount] = useState("")
  const [buyAmount, setBuyAmount] = useState("")
  const [exchangeDate, setExchangeDate] = useState("2026-02-04")
  const [selectedPlatform, setSelectedPlatform] = useState<string>("")
  const [showPlatformRates, setShowPlatformRates] = useState(false)
  const [transactionId, setTransactionId] = useState("")
  const [showSellCurrencyDropdown, setShowSellCurrencyDropdown] = useState(false)
  const [showBuyCurrencyDropdown, setShowBuyCurrencyDropdown] = useState(false)

  // Get platform rates for selected currency pair
  const platformRates = generatePlatformRates(sellCurrency, buyCurrency)
  
  // Find best rate platform
  const getBestPlatform = () => {
    let best = { platform: "", rate: Infinity }
    Object.entries(platformRates).forEach(([platform, rate]) => {
      if (rate < best.rate) best = { platform, rate }
    })
    return best.platform
  }

  const bestPlatform = getBestPlatform()
  const currentRate = selectedPlatform ? platformRates[selectedPlatform] : platformRates[bestPlatform]

  // Auto-calculate amounts
  const handleSellAmountChange = (value: string) => {
    setSellAmount(value)
    if (currentRate && value) {
      setBuyAmount((parseFloat(value) / currentRate).toFixed(2))
    }
    if (value && !showPlatformRates) {
      setShowPlatformRates(true)
    }
  }

  const handleBuyAmountChange = (value: string) => {
    setBuyAmount(value)
    if (currentRate && value) {
      setSellAmount((parseFloat(value) * currentRate).toFixed(2))
    }
    if (value && !showPlatformRates) {
      setShowPlatformRates(true)
    }
  }

  const handlePlatformSelect = (platform: string) => {
    setSelectedPlatform(platform)
    const rate = platformRates[platform]
    if (buyAmount) {
      setSellAmount((parseFloat(buyAmount) * rate).toFixed(2))
    } else if (sellAmount) {
      setBuyAmount((parseFloat(sellAmount) / rate).toFixed(2))
    }
  }

  const handleConfirm = () => {
    const newTransactionId = `C${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
    setTransactionId(newTransactionId)
    setStep("success")
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    const days = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"]
    const months = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"]
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
  }

  const formatShortDate = (dateStr: string) => {
    const date = new Date(dateStr)
    const days = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"]
    return `${days[date.getDay()]}, ${date.getMonth() + 1}月 ${String(date.getDate()).padStart(2, "0")}, ${date.getFullYear()}`
  }

  // Success view
  if (step === "success") {
    const steps = ["已创建", "已扣款", "已处理", "已结汇"]
    return (
      <div className="p-6">
        <div className="max-w-xl mx-auto text-center">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
            <svg className="h-14 w-14 text-amber-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 11c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2s2-.9 2-2v-2c0-1.1-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2s2-.9 2-2v-2c0-1.1-.9-2-2-2z"/>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">换汇创建成功</h2>
          <p className="text-gray-500 mb-6">交易编号: {transactionId}</p>

          <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
            <div className="flex items-center justify-between mb-8">
              {steps.map((s, index) => (
                <div key={s} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mb-2">
                      <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-700">{s}</span>
                  </div>
                  {index < steps.length - 1 && <div className="w-12 h-0.5 bg-green-500 mx-1 mt-[-20px]" />}
                </div>
              ))}
            </div>

            <div className="border border-gray-200 rounded-lg p-4 text-left">
              <div className="mb-2">
                <span className="text-sm text-gray-500">平台名称</span>
                <p className="font-semibold text-gray-900">{selectedPlatform}</p>
              </div>
              <div className="mb-2">
                <span className="text-sm text-gray-500">付款人</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-gray-900">{parseFloat(sellAmount).toFixed(2)} {sellCurrency}</span>
                  <span className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">{allCurrencyFlags[sellCurrency]}</span>
                </div>
              </div>
              <div className="mb-4">
                <span className="text-sm text-gray-500">收款人</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-gray-900">{parseFloat(buyAmount).toFixed(2)} {buyCurrency}</span>
                  <span className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">{allCurrencyFlags[buyCurrency]}</span>
                </div>
              </div>
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">交割日期</span>
                  <span className="text-sm text-gray-900">{formatShortDate(exchangeDate)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">汇率</span>
                  <span className="text-sm text-gray-900">1 {buyCurrency} = {currentRate?.toFixed(6)} {sellCurrency}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <Button variant="outline" onClick={() => { setStep("input"); setSellAmount(""); setBuyAmount(""); setSelectedPlatform(""); setShowPlatformRates(false) }} className="bg-transparent">
              新建换汇
            </Button>
            <Button onClick={onComplete} className="bg-purple-600 hover:bg-purple-700 text-white">
              完成
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Confirm view
  if (step === "confirm") {
    return (
      <div className="p-6">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">确认换汇</h2>
            <Button variant="outline" onClick={onBack} className="bg-transparent">返回</Button>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-100 mb-4">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <div className="text-sm text-gray-500">平台名称</div>
                <div className="font-semibold text-gray-900">{selectedPlatform}</div>
              </div>
            </div>

            <div className="flex items-center gap-4 pb-4 border-b border-gray-100 mb-4">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                <Wallet className="h-5 w-5 text-gray-500" />
              </div>
              <div>
                <div className="text-sm text-gray-500">付款人</div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-blue-600">{parseFloat(sellAmount).toFixed(2)} {sellCurrency}</span>
                  <span className="text-xs bg-red-500 text-white px-1.5 py-0.5 rounded">{allCurrencyFlags[sellCurrency]}</span>
                </div>
                <div className="text-sm text-gray-400">可用余额: 9,998,000.00 {sellCurrency}</div>
              </div>
            </div>

            <div className="flex items-center gap-4 pb-4 border-b border-gray-100 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                <RefreshCw className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <div className="text-sm text-gray-500">汇率</div>
                <div className="font-medium text-blue-600">1 {buyCurrency} = {currentRate?.toFixed(6)} {sellCurrency}</div>
                <div className="text-xs text-gray-400">更新于 18:11:01</div>
              </div>
            </div>

            <div className="flex items-center gap-4 pb-4 border-b border-gray-100 mb-4">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                <Wallet className="h-5 w-5 text-gray-500" />
              </div>
              <div>
                <div className="text-sm text-gray-500">收款人</div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-blue-600">{parseFloat(buyAmount).toFixed(2)} {buyCurrency}</span>
                  <span className="text-xs bg-blue-600 text-white px-1.5 py-0.5 rounded">{allCurrencyFlags[buyCurrency]}</span>
                </div>
                <div className="text-sm text-gray-400">可用余额: 9,996,137.71 {buyCurrency}</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-gray-500" />
              </div>
              <div>
                <div className="text-sm text-gray-500">交割日期</div>
                <div className="font-medium text-gray-900">{formatDate(exchangeDate)}</div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center gap-3 mb-6">
            <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-bold">i</span>
            </div>
            <p className="text-gray-700 text-sm">换汇一经确认，便无法取消。</p>
          </div>

          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={() => setStep("input")} className="bg-transparent">返回</Button>
            <Button onClick={handleConfirm} className="bg-purple-600 hover:bg-purple-700 text-white px-8">确认</Button>
          </div>
        </div>
      </div>
    )
  }

  // Input view (default)
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">新建换汇</h2>
        <Button variant="outline" onClick={onBack} className="bg-transparent">返回</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Instant Exchange Form */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">即时换汇</h3>

          {/* Selected Platform Badge */}
          {selectedPlatform && (
            <div className="flex items-center gap-2 mb-4">
              <span className="text-sm text-gray-500">平台:</span>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">{selectedPlatform}</span>
            </div>
          )}

          {/* Sell Section */}
          <div className="mb-4">
            <label className="text-sm text-gray-500 mb-2 block">卖出</label>
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
              <input
                type="text"
                value={sellAmount}
                onChange={(e) => handleSellAmountChange(e.target.value)}
                placeholder="0.00"
                className="flex-1 px-4 py-3 text-xl font-medium bg-transparent border-none focus:outline-none focus:ring-0"
              />
              <div className="relative">
                <button
                  onClick={() => setShowSellCurrencyDropdown(!showSellCurrencyDropdown)}
                  className="flex items-center gap-2 px-4 py-3 border-l border-gray-200 bg-white hover:bg-gray-50"
                >
                  <span className="font-medium">{sellCurrency}</span>
                  <span className="text-xs bg-red-500 text-white px-1.5 py-0.5 rounded">{allCurrencyFlags[sellCurrency]}</span>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </button>
                {showSellCurrencyDropdown && (
                  <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 w-40 max-h-60 overflow-y-auto">
                    {allCurrencyOptions.map((currency) => (
                      <button
                        key={currency}
                        onClick={() => { setSellCurrency(currency); setShowSellCurrencyDropdown(false); setShowPlatformRates(false) }}
                        className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-left"
                      >
                        <span className="text-xs bg-gray-200 px-1.5 py-0.5 rounded">{allCurrencyFlags[currency]}</span>
                        <span>{currency}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="text-right text-sm text-gray-500 mt-1">
              可用余额: <span className="underline text-purple-600">9,998,000.00 {sellCurrency}</span>
            </div>
          </div>

          {/* Exchange Date */}
          <div className="flex items-center gap-3 py-3 mb-3 border-t border-gray-100">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
              <Calendar className="h-4 w-4 text-gray-400" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">兑换日期</span>
              <div className="text-sm font-medium text-gray-900 border border-gray-200 rounded px-3 py-1.5 bg-white">
                {exchangeDate.split("-").join("/")}
              </div>
            </div>
          </div>

          {/* Exchange Rate - Only show when platform selected */}
          {selectedPlatform && currentRate && (
            <div className="flex items-center gap-3 py-3 mb-3 border-t border-gray-100">
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                <RefreshCw className="h-4 w-4 text-blue-500" />
              </div>
              <div>
                <div className="text-sm text-gray-500">当前汇率</div>
                <div className="font-medium text-blue-600">1 {buyCurrency} = {currentRate.toFixed(6)} {sellCurrency}</div>
                <div className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                  更新于 18:11:00 
                  <RefreshCw className="h-3 w-3 text-green-500" />
                </div>
                <button className="text-xs text-purple-600 hover:underline mt-0.5">显示汇率历史</button>
              </div>
            </div>
          )}

          {/* Divider before Buy section */}
          <div className="border-t border-gray-100 pt-3"></div>

          {/* Buy Section */}
          <div className="mb-4">
            <label className="text-sm text-gray-500 mb-2 block">买入</label>
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
              <input
                type="text"
                value={buyAmount}
                onChange={(e) => handleBuyAmountChange(e.target.value)}
                placeholder="0.00"
                className="flex-1 px-4 py-3 text-xl font-medium bg-transparent border-none focus:outline-none focus:ring-0"
              />
              <div className="relative">
                <button
                  onClick={() => setShowBuyCurrencyDropdown(!showBuyCurrencyDropdown)}
                  className="flex items-center gap-2 px-4 py-3 border-l border-gray-200 bg-white hover:bg-gray-50"
                >
                  <span className="font-medium">{buyCurrency}</span>
                  <span className="text-xs bg-blue-600 text-white px-1.5 py-0.5 rounded">{allCurrencyFlags[buyCurrency]}</span>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </button>
                {showBuyCurrencyDropdown && (
                  <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 w-40 max-h-60 overflow-y-auto">
                    {allCurrencyOptions.map((currency) => (
                      <button
                        key={currency}
                        onClick={() => { setBuyCurrency(currency); setShowBuyCurrencyDropdown(false); setShowPlatformRates(false) }}
                        className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-left"
                      >
                        <span className="text-xs bg-gray-200 px-1.5 py-0.5 rounded">{allCurrencyFlags[currency]}</span>
                        <span>{currency}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="text-right text-sm text-gray-500 mt-1">
              可用余额: 9,996,137.71 {buyCurrency}
            </div>
          </div>

          {/* Next Button */}
          <div className="flex justify-end">
            <Button 
              onClick={() => setStep("confirm")}
              disabled={!selectedPlatform || !sellAmount || !buyAmount}
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 disabled:opacity-50"
            >
              下一步
            </Button>
          </div>
        </div>

        {/* Right: Platform Rates */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">平台汇率对比</h3>
          <p className="text-sm text-gray-500 mb-4">
            {sellCurrency} 兑换 {buyCurrency} 各平台实时汇率
          </p>

          {showPlatformRates ? (
            <div className="space-y-3">
              {platformOptions.map((platform) => {
                const rate = platformRates[platform]
                const isBest = platform === bestPlatform
                const isSelected = platform === selectedPlatform
                return (
                  <div
                    key={platform}
                    onClick={() => handlePlatformSelect(platform)}
                    className={`relative border-2 rounded-xl p-4 cursor-pointer transition-all ${
                      isSelected 
                        ? "border-purple-500 bg-purple-50 shadow-md" 
                        : isBest 
                          ? "border-green-500 bg-gradient-to-r from-green-50 to-emerald-50 shadow-sm" 
                          : "border-gray-200 hover:border-purple-300 hover:bg-gray-50"
                    }`}
                  >
                    {isBest && (
                      <div className="absolute -top-3 left-4 flex items-center gap-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs px-3 py-1 rounded-full shadow-sm">
                        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="font-semibold">最优推荐</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          isSelected 
                            ? "bg-purple-600 border-purple-600" 
                            : "border-gray-300 bg-white"
                        }`}>
                          {isSelected && (
                            <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className={`font-medium ${isBest ? "text-green-700" : "text-gray-900"}`}>{platform}</span>
                      </div>
                      <div className="text-right">
                        <div className={`font-bold text-lg ${isBest ? "text-green-600" : isSelected ? "text-purple-600" : "text-gray-700"}`}>
                          1 {buyCurrency} = {rate?.toFixed(6)} {sellCurrency}
                        </div>
                        <div className="text-xs text-gray-400">更新于 18:11:01</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <RefreshCw className="h-12 w-12 mb-3 text-gray-300" />
              <p className="text-center">请先输入兑换金额<br />系统将自动显示各平台汇率</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function PlaceholderContent({ title }: { title: string }) {
  return (
    <div className="p-6">
      <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
        <div className="text-gray-400 text-lg">{title}</div>
        <p className="text-gray-300 mt-2">功能开发中...</p>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const router = useRouter()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [expandedMenus, setExpandedMenus] = useState<string[]>([])
  const [tabs, setTabs] = useState([{ id: "workstation", name: "工作台", closable: false }])
  const [activeTab, setActiveTab] = useState("workstation")
  const [showAlert, setShowAlert] = useState(false)
  const [showAlertIcon, setShowAlertIcon] = useState(true)
  const [currency, setCurrency] = useState("CNY")
  const [paymentLinkView, setPaymentLinkView] = useState<"list" | "create" | "detail">("list")
  const [selectedLinkId, setSelectedLinkId] = useState<string | null>(null)
  const [paymentDetailView, setPaymentDetailView] = useState<"list" | "detail">("list")
  const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(null)
  const [cardDetailView, setCardDetailView] = useState<"list" | "create" | "view">("list")
  const [cardList, setCardList] = useState(cardListData)
  const [selectedCard, setSelectedCard] = useState<typeof cardListData[0] | null>(null)
  const [forexView, setForexView] = useState<"list" | "create">("list")

  const handleLogout = () => {
    router.push("/")
  }

  const toggleMenu = (menuId: string) => {
    if (sidebarCollapsed) return
    setExpandedMenus((prev) =>
      prev.includes(menuId) ? prev.filter((id) => id !== menuId) : [...prev, menuId]
    )
  }

  const openTab = (id: string, name: string) => {
    if (!tabs.find((tab) => tab.id === id)) {
      setTabs([...tabs, { id, name, closable: true }])
    }
    setActiveTab(id)
    // Reset payment link view when switching tabs
    if (id === "income-link") {
      setPaymentLinkView("list")
      setSelectedLinkId(null)
    }
    // Reset payment detail view when switching tabs
    if (id === "payment-detail") {
      setPaymentDetailView("list")
      setSelectedPaymentId(null)
    }
    // Reset card detail view when switching tabs
    if (id === "card-detail") {
      setCardDetailView("list")
      setSelectedCard(null)
    }
    // Reset forex view when switching tabs
    if (id === "forex-detail") {
      setForexView("list")
    }
  }

  const closeTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const newTabs = tabs.filter((tab) => tab.id !== id)
    setTabs(newTabs)
    if (activeTab === id && newTabs.length > 0) {
      setActiveTab(newTabs[newTabs.length - 1].id)
    }
  }

  const closeAlert = () => {
    setShowAlert(false)
    setShowAlertIcon(true)
  }

  const renderTabContent = () => {
    if (activeTab === "workstation") {
      return <WorkstationContent currency={currency} />
    }
    if (activeTab === "income-detail") {
      return <IncomeDetailContent currency={currency} />
    }
    if (activeTab === "income-link") {
      if (paymentLinkView === "create") {
        return <CreatePaymentLinkContent onBack={() => setPaymentLinkView("list")} />
      }
      if (paymentLinkView === "detail" && selectedLinkId) {
        return <PaymentLinkDetailContent linkId={selectedLinkId} onBack={() => setPaymentLinkView("list")} />
      }
      return (
        <PaymentLinkContent 
          onOpenCreate={() => setPaymentLinkView("create")}
          onOpenDetail={(id) => {
            setSelectedLinkId(id)
            setPaymentLinkView("detail")
          }}
        />
      )
    }
    if (activeTab === "payment-detail") {
      if (paymentDetailView === "detail" && selectedPaymentId) {
        return <PaymentDetailViewContent detailId={selectedPaymentId} onBack={() => setPaymentDetailView("list")} />
      }
      return (
        <PaymentDetailContent 
          currency={currency}
          onViewDetail={(id) => {
            setSelectedPaymentId(id)
            setPaymentDetailView("detail")
          }}
        />
      )
    }
    if (activeTab === "third-party-flow") {
      return <ThirdPartyFlowContent />
    }
    if (activeTab === "card-transaction") {
      return <CardTransactionContent />
    }
    if (activeTab === "card-detail") {
      if (cardDetailView === "create") {
        return (
          <CreateCardContent 
            onBack={() => setCardDetailView("list")}
            onCardCreated={(newCard) => {
              setCardList(prev => [...prev, newCard])
              setCardDetailView("list")
            }}
          />
        )
      }
      if (cardDetailView === "view" && selectedCard) {
        return (
          <CardDetailViewContent 
            card={selectedCard}
            onBack={() => {
              setCardDetailView("list")
              setSelectedCard(null)
            }}
          />
        )
      }
      return (
        <CardDetailContent 
          onCreateCard={() => setCardDetailView("create")} 
          cards={cardList}
          onViewCard={(card) => {
            setSelectedCard(card)
            setCardDetailView("view")
          }}
        />
      )
    }
    if (activeTab === "forex-detail") {
      if (forexView === "create") {
        return (
          <CreateForexContent 
            onBack={() => setForexView("list")}
            onComplete={() => setForexView("list")}
          />
        )
      }
      return <ForexDetailContent onCreateForex={() => setForexView("create")} />
    }
    const tab = tabs.find((t) => t.id === activeTab)
    return <PlaceholderContent title={tab?.name || ""} />
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex">
      {/* Sidebar */}
      <aside 
        className={`bg-white border-r border-gray-200 flex flex-col shrink-0 transition-all duration-300 ${
          sidebarCollapsed ? "w-16" : "w-56"
        }`}
      >
        {/* Logo/Title Area */}
        <div className="h-14 flex items-center px-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 bg-green-500 rounded-full shrink-0" />
            {!sidebarCollapsed && (
              <span className="text-base font-semibold text-gray-900 whitespace-nowrap">
                Tec Smarter Pay
              </span>
            )}
            {sidebarCollapsed && (
              <span className="text-base font-bold text-gray-900">TSP</span>
            )}
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 py-2 overflow-y-auto">
          {menuConfig.map((menu) => (
            <div key={menu.id}>
              {menu.children ? (
                <>
                  <button
                    onClick={() => toggleMenu(menu.id)}
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-gray-600 hover:bg-gray-50 transition-colors ${
                      sidebarCollapsed ? "justify-center" : ""
                    }`}
                    title={sidebarCollapsed ? menu.name : undefined}
                  >
                    <div className={`flex items-center ${sidebarCollapsed ? "" : "gap-3"}`}>
                      <menu.icon className="h-5 w-5 text-gray-500 shrink-0" />
                      {!sidebarCollapsed && (
                        <span className="text-sm">{menu.name}</span>
                      )}
                    </div>
                    {!sidebarCollapsed && (
                      expandedMenus.includes(menu.id) ? (
                        <ChevronDown className="h-4 w-4 text-gray-400" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      )
                    )}
                  </button>
                  {!sidebarCollapsed && expandedMenus.includes(menu.id) && (
                    <div className="bg-gray-50">
                      {menu.children.map((child) => (
                        <button
                          key={child.id}
                          onClick={() => openTab(child.id, child.name)}
                          className={`w-full text-left pl-12 pr-4 py-2 text-sm transition-colors ${
                            activeTab === child.id
                              ? "text-blue-600 bg-blue-50"
                              : "text-gray-600 hover:bg-gray-100"
                          }`}
                        >
                          {child.name}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <button
                  onClick={() => openTab(menu.id, menu.name)}
                  className={`w-full flex items-center px-4 py-2.5 transition-colors ${
                    activeTab === menu.id
                      ? "text-blue-600 bg-blue-50"
                      : "text-gray-600 hover:bg-gray-50"
                  } ${sidebarCollapsed ? "justify-center" : "gap-3"}`}
                  title={sidebarCollapsed ? menu.name : undefined}
                >
                  <menu.icon className={`h-5 w-5 shrink-0 ${activeTab === menu.id ? "text-blue-600" : "text-gray-500"}`} />
                  {!sidebarCollapsed && (
                    <span className="text-sm">{menu.name}</span>
                  )}
                </button>
              )}
            </div>
          ))}
        </nav>

        {/* Collapse Toggle */}
        <div className="border-t border-gray-200 p-2">
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="w-full flex items-center justify-center p-2 text-gray-500 hover:bg-gray-100 rounded-md transition-colors"
          >
            {sidebarCollapsed ? (
              <PanelLeft className="h-5 w-5" />
            ) : (
              <PanelLeftClose className="h-5 w-5" />
            )}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="border-b border-gray-200 bg-white h-14 flex items-center px-4 justify-end shrink-0">
          <div className="flex items-center gap-3">
            {/* Currency Selector */}
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-1.5 text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="CNY">人民币 (CNY)</option>
              <option value="USD">美金 (USD)</option>
            </select>

            {/* Alert Icon */}
            {showAlertIcon && (
              <button
                onClick={() => setShowAlert(true)}
                className="relative p-2 rounded-md hover:bg-gray-100 transition-colors"
              >
                <Bell className="h-5 w-5 text-gray-600" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />
              </button>
            )}

            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="bg-transparent text-gray-600 border-gray-300 hover:bg-gray-100 hover:text-gray-900 transition-colors"
            >
              <LogOut className="mr-2 h-4 w-4" />
              退出登录
            </Button>
          </div>
        </header>

        {/* Tabs Bar */}
        <div className="bg-white border-b border-gray-200 flex items-center h-10 px-2 gap-1 shrink-0">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-t-md text-sm cursor-pointer transition-colors ${
                activeTab === tab.id
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span>{tab.name}</span>
              {tab.closable && (
                <button
                  onClick={(e) => closeTab(tab.id, e)}
                  className="p-0.5 rounded hover:bg-gray-200 transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-auto bg-gray-50">{renderTabContent()}</div>
      </div>

      {/* Alert Modal */}
      {showAlert && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
              <div className="flex items-center gap-2 text-red-600">
                <AlertCircle className="h-5 w-5" />
                <span className="font-semibold">重要提醒</span>
              </div>
              <button
                onClick={closeAlert}
                className="p-1 rounded hover:bg-gray-100 transition-colors"
              >
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5">
              <p className="text-gray-500 text-sm mb-4">需要您关注的异常和待办事项</p>

              {/* Alert Item */}
              <div className="bg-red-50 border border-red-100 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-red-600 font-medium mb-1">异常交易预警</div>
                    <p className="text-gray-600 text-sm">
                      订单 #20240114001 长时间未结算，已超过48小时
                    </p>
                    <p className="text-gray-400 text-xs mt-2">5分钟前</p>
                  </div>
                  <button className="text-red-600 text-sm font-medium hover:underline">
                    查看
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
