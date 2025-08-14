import React from 'react'
import {Bar} from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function BarComponent() {

  const bar_char_data = {
    labels: ['Rent', 'Groceries', 'Utilities', 'Entertainment', 'Transportation'],
    datasets: [
      {
        label: 'Monthly Expenses',
        data: [1200, 300, 150, 200, 100],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1
      }
    ]
  }

  return (
    <Bar
      data={bar_char_data}
      width={600}
      height={400}
      options={{
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
          },
          title: {
            display: true,
            text: 'Monthly Expenses Bar Chart'
          }
        }
      }}
    />
  )
}

export default BarComponent