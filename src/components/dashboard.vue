<template>
  <div class="dashboard-container">
    <el-card class="header-card">
      <div class="header-content">
        <h2>数据分析仪表板</h2>
        <p>实时监控和分析网站数据趋势，帮助您做出更明智的决策</p>
        <el-date-picker
          v-model="dateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          style="margin-top: 15px;"
          @change="updateCharts">
        </el-date-picker>
      </div>
    </el-card>

    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon" style="background: #409eff;">
              <i class="el-icon-view"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.totalVisits }}</div>
              <div class="stat-label">总访问量</div>
            </div>
          </div>
          <div class="stat-trend" :class="stats.visitsTrend > 0 ? 'up' : 'down'">
            <i :class="stats.visitsTrend > 0 ? 'el-icon-arrow-up' : 'el-icon-arrow-down'"></i>
            <span>{{ Math.abs(stats.visitsTrend) }}%</span>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon" style="background: #67c23a;">
              <i class="el-icon-user"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.uniqueUsers }}</div>
              <div class="stat-label">独立访客</div>
            </div>
          </div>
          <div class="stat-trend" :class="stats.usersTrend > 0 ? 'up' : 'down'">
            <i :class="stats.usersTrend > 0 ? 'el-icon-arrow-up' : 'el-icon-arrow-down'"></i>
            <span>{{ Math.abs(stats.usersTrend) }}%</span>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon" style="background: #e6a23c;">
              <i class="el-icon-time"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.avgDuration }}</div>
              <div class="stat-label">平均停留时间</div>
            </div>
          </div>
          <div class="stat-trend" :class="stats.durationTrend > 0 ? 'up' : 'down'">
            <i :class="stats.durationTrend > 0 ? 'el-icon-arrow-up' : 'el-icon-arrow-down'"></i>
            <span>{{ Math.abs(stats.durationTrend) }}%</span>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon" style="background: #f56c6c;">
              <i class="el-icon-share"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.conversionRate }}%</div>
              <div class="stat-label">转化率</div>
            </div>
          </div>
          <div class="stat-trend" :class="stats.conversionTrend > 0 ? 'up' : 'down'">
            <i :class="stats.conversionTrend > 0 ? 'el-icon-arrow-up' : 'el-icon-arrow-down'"></i>
            <span>{{ Math.abs(stats.conversionTrend) }}%</span>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20">
      <el-col :span="16">
        <el-card class="chart-card">
          <div slot="header">
            <span>访问趋势分析</span>
            <el-radio-group v-model="chartType" size="small" style="margin-left: 20px;" @change="updateCharts">
              <el-radio-button label="line">折线图</el-radio-button>
              <el-radio-button label="bar">柱状图</el-radio-button>
            </el-radio-group>
          </div>
          <div class="chart-container">
            <canvas ref="trendChart"></canvas>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card class="chart-card">
          <div slot="header">
            <span>用户来源分布</span>
          </div>
          <div class="chart-container">
            <canvas ref="sourceChart"></canvas>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card class="chart-card">
          <div slot="header">
            <span>工具分类访问量</span>
          </div>
          <div class="chart-container">
            <canvas ref="categoryChart"></canvas>
          </div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card class="chart-card">
          <div slot="header">
            <span>用户行为雷达图</span>
          </div>
          <div class="chart-container">
            <canvas ref="radarChart"></canvas>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card class="chart-card">
          <div slot="header">
            <span>每日活跃用户</span>
            <el-select v-model="activeUserPeriod" size="small" style="margin-left: 20px;" @change="updateActiveUserChart">
              <el-option label="最近7天" value="7"></el-option>
              <el-option label="最近14天" value="14"></el-option>
              <el-option label="最近30天" value="30"></el-option>
            </el-select>
          </div>
          <div class="chart-container">
            <canvas ref="activeUserChart"></canvas>
          </div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card class="chart-card">
          <div slot="header">
            <span>页面性能历史</span>
          </div>
          <div class="chart-container">
            <canvas ref="performanceChart"></canvas>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card style="margin-top: 20px;">
      <div slot="header">
        <span>实时数据流</span>
        <el-tag type="success" size="small" effect="dark" style="margin-left: 10px;">实时更新</el-tag>
      </div>
      <el-table :data="realTimeData" style="width: 100%">
        <el-table-column prop="time" label="时间" width="180"></el-table-column>
        <el-table-column prop="user" label="用户"></el-table-column>
        <el-table-column prop="action" label="行为"></el-table-column>
        <el-table-column prop="page" label="页面"></el-table-column>
        <el-table-column prop="duration" label="停留时间"></el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script>
import Chart from 'chart.js'

export default {
  name: 'Dashboard',
  data() {
    return {
      dateRange: [],
      chartType: 'line',
      activeUserPeriod: '7',
      stats: {
        totalVisits: 125680,
        uniqueUsers: 45230,
        avgDuration: '3:25',
        conversionRate: 8.5,
        visitsTrend: 12.5,
        usersTrend: 8.3,
        durationTrend: -2.1,
        conversionTrend: 5.6
      },
      realTimeData: []
    }
  },
  mounted() {
    this.initCharts()
    this.startRealTimeData()
  },
  methods: {
    initCharts() {
      this.initTrendChart()
      this.initSourceChart()
      this.initCategoryChart()
      this.initRadarChart()
      this.initActiveUserChart()
      this.initPerformanceChart()
    },

    initTrendChart() {
      const ctx = this.$refs.trendChart.getContext('2d')
      
      const labels = this.generateDateLabels(14)
      const visitData = this.generateRandomData(14, 500, 2000)
      const userData = this.generateRandomData(14, 200, 800)

      this.trendChart = new Chart(ctx, {
        type: this.chartType,
        data: {
          labels: labels,
          datasets: [
            {
              label: '访问量',
              data: visitData,
              borderColor: '#409eff',
              backgroundColor: 'rgba(64, 158, 255, 0.1)',
              fill: this.chartType === 'line',
              lineTension: 0.4,
              pointRadius: 4,
              pointHoverRadius: 6
            },
            {
              label: '用户数',
              data: userData,
              borderColor: '#67c23a',
              backgroundColor: 'rgba(103, 194, 58, 0.1)',
              fill: this.chartType === 'line',
              lineTension: 0.4,
              pointRadius: 4,
              pointHoverRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          legend: {
            position: 'top'
          },
          tooltips: {
            mode: 'index',
            intersect: false
          },
          scales: {
            xAxes: [{
              gridLines: {
                display: false
              }
            }],
            yAxes: [{
              ticks: {
                beginAtZero: true
              },
              gridLines: {
                color: 'rgba(0, 0, 0, 0.05)'
              }
            }]
          }
        }
      })
    },

    initSourceChart() {
      const ctx = this.$refs.sourceChart.getContext('2d')
      
      this.sourceChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['直接访问', '搜索引擎', '社交媒体', '外部链接', '推荐', '其他'],
          datasets: [{
            data: [35, 28, 15, 12, 7, 3],
            backgroundColor: [
              '#409eff',
              '#67c23a',
              '#e6a23c',
              '#f56c6c',
              '#909399',
              '#00d4ff'
            ],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          legend: {
            position: 'bottom'
          },
          tooltips: {
            callbacks: {
              label: function(tooltipItem, data) {
                var label = data.labels[tooltipItem.index] || ''
                var value = data.datasets[tooltipItem.datasetIndex].data[tooltipItem.index]
                return label + ': ' + value + '%'
              }
            }
          },
          cutoutPercentage: 60
        }
      })
    },

    initCategoryChart() {
      const ctx = this.$refs.categoryChart.getContext('2d')
      
      const categories = ['开发工具', '常用网站', 'Vue资源', '项目案例', '娱乐休闲', '学习资源']
      const data = [4500, 3800, 3200, 2800, 2200, 1800]
      
      this.categoryChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: categories,
          datasets: [{
            label: '访问量',
            data: data,
            backgroundColor: [
              'rgba(64, 158, 255, 0.8)',
              'rgba(103, 194, 58, 0.8)',
              'rgba(230, 162, 60, 0.8)',
              'rgba(245, 108, 108, 0.8)',
              'rgba(144, 147, 153, 0.8)',
              'rgba(0, 212, 255, 0.8)'
            ],
            borderColor: [
              '#409eff',
              '#67c23a',
              '#e6a23c',
              '#f56c6c',
              '#909399',
              '#00d4ff'
            ],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          legend: {
            display: false
          },
          scales: {
            xAxes: [{
              gridLines: {
                display: false
              }
            }],
            yAxes: [{
              ticks: {
                beginAtZero: true
              },
              gridLines: {
                color: 'rgba(0, 0, 0, 0.05)'
              }
            }]
          }
        }
      })
    },

    initRadarChart() {
      const ctx = this.$refs.radarChart.getContext('2d')
      
      this.radarChart = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: ['浏览深度', '停留时间', '点击率', '分享率', '收藏率', '回访率', '转化率'],
          datasets: [
            {
              label: '当前用户',
              data: [75, 65, 80, 45, 60, 70, 55],
              borderColor: '#409eff',
              backgroundColor: 'rgba(64, 158, 255, 0.2)',
              pointBackgroundColor: '#409eff',
              pointBorderColor: '#fff',
              pointHoverBackgroundColor: '#fff',
              pointHoverBorderColor: '#409eff'
            },
            {
              label: '平均水平',
              data: [60, 55, 65, 40, 50, 55, 45],
              borderColor: '#909399',
              backgroundColor: 'rgba(144, 147, 153, 0.1)',
              pointBackgroundColor: '#909399',
              pointBorderColor: '#fff',
              pointHoverBackgroundColor: '#fff',
              pointHoverBorderColor: '#909399'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          legend: {
            position: 'top'
          },
          scale: {
            ticks: {
              beginAtZero: true,
              max: 100,
              stepSize: 20
            },
            gridLines: {
              color: 'rgba(0, 0, 0, 0.1)'
            },
            angleLines: {
              color: 'rgba(0, 0, 0, 0.1)'
            }
          }
        }
      })
    },

    initActiveUserChart() {
      const ctx = this.$refs.activeUserChart.getContext('2d')
      const days = parseInt(this.activeUserPeriod)
      
      const labels = this.generateDateLabels(days)
      const data = this.generateRandomData(days, 1000, 5000)
      
      this.activeUserChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [{
            label: '日活跃用户',
            data: data,
            borderColor: '#67c23a',
            backgroundColor: 'rgba(103, 194, 58, 0.1)',
            fill: true,
            lineTension: 0.4,
            pointRadius: 3,
            pointHoverRadius: 5
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          legend: {
            display: false
          },
          scales: {
            xAxes: [{
              gridLines: {
                display: false
              },
              ticks: {
                maxTicksLimit: 8
              }
            }],
            yAxes: [{
              ticks: {
                beginAtZero: true
              },
              gridLines: {
                color: 'rgba(0, 0, 0, 0.05)'
              }
            }]
          }
        }
      })
    },

    initPerformanceChart() {
      const ctx = this.$refs.performanceChart.getContext('2d')
      
      const labels = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
      
      this.performanceChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [
            {
              label: '性能评分',
              data: [78, 82, 75, 88, 85, 90, 87],
              borderColor: '#409eff',
              backgroundColor: 'transparent',
              lineTension: 0.4,
              yAxisID: 'y-axis-1'
            },
            {
              label: '加载时间(秒)',
              data: [2.5, 2.2, 2.8, 1.8, 2.0, 1.5, 1.7],
              borderColor: '#f56c6c',
              backgroundColor: 'transparent',
              lineTension: 0.4,
              yAxisID: 'y-axis-2'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          legend: {
            position: 'top'
          },
          scales: {
            xAxes: [{
              gridLines: {
                display: false
              }
            }],
            yAxes: [{
              id: 'y-axis-1',
              type: 'linear',
              display: true,
              position: 'left',
              ticks: {
                min: 0,
                max: 100
              },
              scaleLabel: {
                display: true,
                labelString: '性能评分'
              }
            }, {
              id: 'y-axis-2',
              type: 'linear',
              display: true,
              position: 'right',
              ticks: {
                min: 0,
                max: 5
              },
              scaleLabel: {
                display: true,
                labelString: '加载时间(秒)'
              },
              gridLines: {
                drawOnChartArea: false
              }
            }]
          }
        }
      })
    },

    updateCharts() {
      if (this.trendChart) {
        this.trendChart.destroy()
      }
      this.initTrendChart()
    },

    updateActiveUserChart() {
      if (this.activeUserChart) {
        this.activeUserChart.destroy()
      }
      this.initActiveUserChart()
    },

    generateDateLabels(days) {
      const labels = []
      const today = new Date()
      
      for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today)
        date.setDate(date.getDate() - i)
        labels.push(`${date.getMonth() + 1}/${date.getDate()}`)
      }
      
      return labels
    },

    generateRandomData(count, min, max) {
      const data = []
      for (let i = 0; i < count; i++) {
        data.push(Math.floor(Math.random() * (max - min + 1)) + min)
      }
      return data
    },

    startRealTimeData() {
      const actions = ['点击', '浏览', '搜索', '收藏', '分享', '评论']
      const pages = ['首页', '工具页面', '项目页面', '推荐页面', '性能分析']
      const users = ['用户A', '用户B', '用户C', '用户D', '用户E', '访客']

      this.realTimeData = []
      
      for (let i = 0; i < 5; i++) {
        this.realTimeData.unshift(this.generateRealTimeItem(actions, pages, users))
      }

      var self = this
      setInterval(function() {
        if (self.realTimeData.length >= 10) {
          self.realTimeData.pop()
        }
        self.realTimeData.unshift(self.generateRealTimeItem(actions, pages, users))
      }, 5000)
    },

    generateRealTimeItem(actions, pages, users) {
      const now = new Date()
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`
      
      return {
        time: timeStr,
        user: users[Math.floor(Math.random() * users.length)],
        action: actions[Math.floor(Math.random() * actions.length)],
        page: pages[Math.floor(Math.random() * pages.length)],
        duration: `${Math.floor(Math.random() * 300)}秒`
      }
    }
  }
}
</script>

<style scoped>
.dashboard-container {
  padding: 20px;
}

.header-card {
  margin-bottom: 20px;
}

.header-content h2 {
  margin: 0 0 10px 0;
  color: #303133;
}

.header-content p {
  margin: 0;
  color: #606266;
}

.stats-row {
  margin-bottom: 20px;
}

.stat-card {
  border-radius: 8px;
}

.stat-content {
  display: flex;
  align-items: center;
}

.stat-icon {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
}

.stat-icon i {
  font-size: 24px;
  color: white;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #303133;
}

.stat-label {
  font-size: 13px;
  color: #909399;
  margin-top: 5px;
}

.stat-trend {
  margin-top: 15px;
  padding-top: 10px;
  border-top: 1px solid #ebeef5;
  font-size: 13px;
}

.stat-trend.up {
  color: #67c23a;
}

.stat-trend.down {
  color: #f56c6c;
}

.chart-card {
  height: 100%;
}

.chart-container {
  height: 350px;
  position: relative;
}
</style>
