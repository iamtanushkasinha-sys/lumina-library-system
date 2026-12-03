/**
 * Analytics and Chart.js integration
 * Visualizes lending trends, category distribution, and collection health.
 */

class AnalyticsManager {
  constructor() {
    this.categoryChart = null;
    this.trendChart = null;
  }

  renderCategoryChart(canvasId, categoryData) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    if (this.categoryChart) {
      this.categoryChart.destroy();
      this.categoryChart = null;
    }

    const labels = Object.keys(categoryData);
    const data = Object.values(categoryData);

    // Heritage Library & Archival Color Palette
    const colors = [
      '#14532d', '#d97706', '#0f766e', '#9f1239',
      '#78350f', '#1e40af', '#4d7c0f', '#57534e'
    ];

    if (typeof Chart !== 'undefined') {
      const ctx = canvas.getContext('2d');
      const isDark = document.documentElement.classList.contains('dark');
      this.categoryChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: labels,
          datasets: [{
            data: data,
            backgroundColor: colors.slice(0, labels.length),
            borderWidth: 2,
            borderColor: isDark ? '#1c1917' : '#fffdf8'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'right',
              labels: {
                boxWidth: 12,
                font: { family: '"Plus Jakarta Sans", Inter, system-ui, sans-serif', size: 11 },
                color: isDark ? '#d6d3d1' : '#57534e'
              }
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  return ` ${context.label}: ${context.raw} volumes`;
                }
              }
            }
          },
          cutout: '66%'
        }
      });
    } else {
      // Fallback HTML bar representation if CDN is unavailable offline
      const container = canvas.parentElement;
      container.innerHTML = `
        <div class="space-y-3 pt-2">
          ${labels.map((lbl, i) => `
            <div>
              <div class="flex justify-between text-xs font-medium mb-1">
                <span>${lbl}</span>
                <span>${data[i]} copies</span>
              </div>
              <div class="w-full bg-stone-200 dark:bg-stone-700 h-2 rounded-full overflow-hidden">
                <div class="h-full rounded-full" style="width: ${(data[i] / Math.max(...data, 1) * 100)}%; background-color: ${colors[i % colors.length]}"></div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }
  }

  renderTrendChart(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    if (this.trendChart) {
      this.trendChart.destroy();
      this.trendChart = null;
    }

    const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
    const checkouts = [45, 52, 68, 79, 94, 118];
    const returns = [40, 48, 62, 75, 88, 102];

    if (typeof Chart !== 'undefined') {
      const ctx = canvas.getContext('2d');
      const isDark = document.documentElement.classList.contains('dark');
      const textColor = isDark ? '#a8a29e' : '#78716c';
      const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(120,113,108,0.12)';

      this.trendChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: months,
          datasets: [
            {
              label: 'Books Issued',
              data: checkouts,
              backgroundColor: isDark ? '#10b981' : '#14532d',
              borderRadius: 6,
              barPercentage: 0.6
            },
            {
              label: 'Books Returned',
              data: returns,
              backgroundColor: '#d97706',
              borderRadius: 6,
              barPercentage: 0.6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'top',
              align: 'end',
              labels: {
                boxWidth: 12,
                font: { family: '"Plus Jakarta Sans", Inter, system-ui, sans-serif', size: 12 },
                color: textColor
              }
            }
          },
          scales: {
            x: {
              grid: { display: false },
              ticks: { color: textColor, font: { size: 11 } }
            },
            y: {
              grid: { color: gridColor },
              ticks: { color: textColor, font: { size: 11 } }
            }
          }
        }
      });
    }
  }
}

window.analyticsManager = new AnalyticsManager();
