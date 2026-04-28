import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { ConformanceStatus, Priority } from './types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getStatusColor(status: ConformanceStatus): string {
  switch (status) {
    case 'conforme': return 'text-green-700 bg-green-100 border-green-200'
    case 'nao_conforme': return 'text-red-700 bg-red-100 border-red-200'
    case 'atencao': return 'text-yellow-700 bg-yellow-100 border-yellow-200'
    case 'nao_aplicavel': return 'text-gray-700 bg-gray-100 border-gray-200'
  }
}

export function getStatusBadgeColor(status: ConformanceStatus): string {
  switch (status) {
    case 'conforme': return 'bg-green-100 text-green-800'
    case 'nao_conforme': return 'bg-red-100 text-red-800'
    case 'atencao': return 'bg-yellow-100 text-yellow-800'
    case 'nao_aplicavel': return 'bg-gray-100 text-gray-800'
  }
}

export function getStatusLabel(status: ConformanceStatus): string {
  switch (status) {
    case 'conforme': return 'Conforme'
    case 'nao_conforme': return 'Não Conforme'
    case 'atencao': return 'Atenção'
    case 'nao_aplicavel': return 'N/A'
  }
}

export function getPriorityColor(priority: Priority): string {
  switch (priority) {
    case 'alta': return 'text-red-700 bg-red-100'
    case 'media': return 'text-yellow-700 bg-yellow-100'
    case 'baixa': return 'text-green-700 bg-green-100'
  }
}

export function getPriorityLabel(priority: Priority): string {
  switch (priority) {
    case 'alta': return 'Alta'
    case 'media': return 'Média'
    case 'baixa': return 'Baixa'
  }
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => {
      const result = reader.result as string
      resolve(result.split(',')[1])
    }
    reader.onerror = reject
  })
}

export function fileToText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsText(file, 'utf-8')
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
  })
}
