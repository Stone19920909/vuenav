<template>
  <div class="performance-container">
    <el-card class="search-card">
      <div slot="header">
        <span>页面性能分析</span>
      </div>
      <el-row :gutter="20">
        <el-col :span="18">
          <el-input v-model="url" placeholder="请输入要分析的网址，例如：https://example.com" size="large">
            <template slot="prepend">URL</template>
          </el-input>
        </el-col>
        <el-col :span="6">
          <el-button type="primary" size="large" @click="analyzePerformance" :loading="loading" style="width: 100%;">
            {{ loading ? '分析中...' : '开始分析' }}
          </el-button>
        </el-col>
      </el-row>
      <div class="tips">
        <el-tag type="info">提示：使用Google PageSpeed Insights API进行性能分析，可能需要科学上网</el-tag>
      </div>
    </el-card>

    <el-alert
      v-if="warning"
      :title="warning"
      type="warning"
      :closable="false"
      show-icon
      class="warning-alert">
    </el-alert>

    <el-row :gutter="20" v-if="scores">
      <el-col :span="6" v-for="(score, key) in scores" :key="key">
        <el-card class="score-card">
          <div class="score-wrapper">
            <div class="score-circle" :style="getScoreColor(score)">
              <span class="score-value">{{ score }}</span>
            </div>
            <div class="score-label">
              {{ getScoreLabel(key) }}
              <el-tag v-if="isMockData" type="warning" size="mini" style="margin-left: 5px;">示例</el-tag>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card v-if="labData && labData.length > 0">
      <div slot="header">
        <span>实验室数据</span>
      </div>
      <el-table :data="labData" style="width: 100%">
        <el-table-column prop="title" label="指标" width="200"></el-table-column>
        <el-table-column prop="value" label="数值"></el-table-column>
        <el-table-column prop="score" label="评分" width="100">
          <template slot-scope="scope">
            <el-tag :type="getTagType(scope.row.score)">{{ scope.row.score }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-card v-if="opportunities && opportunities.length > 0" class="opportunities-card">
      <div slot="header">
        <span>优化建议</span>
      </div>
      <el-collapse accordion>
        <el-collapse-item v-for="(item, index) in opportunities" :key="index" :title="item.title">
          <div class="opportunity-detail">
            <p><strong>描述：</strong>{{ item.description }}</p>
            <p><strong>预计节省时间：</strong>{{ item.displayValue }}</p>
            <div v-if="item.details && item.details.length > 0">
              <p><strong>详细信息：</strong></p>
              <ul>
                <li v-for="(detail, idx) in item.details" :key="idx">{{ detail }}</li>
              </ul>
            </div>
          </div>
        </el-collapse-item>
      </el-collapse>
    </el-card>

    <el-card v-if="!loading && !scores && !error" class="sample-card">
      <div slot="header">
        <span>示例分析结果</span>
      </div>
      <div class="sample-content">
        <p>请输入URL并点击"开始分析"按钮查看真实的性能分析结果。</p>
        <p>以下是一些常见的性能指标和优化建议：</p>
        <el-row :gutter="20">
          <el-col :span="8">
            <div class="sample-item">
              <h4>性能指标</h4>
              <ul>
                <li>首次内容绘制 (FCP)</li>
                <li>最大内容绘制 (LCP)</li>
                <li>累积布局偏移 (CLS)</li>
                <li>可交互时间 (TTI)</li>
              </ul>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="sample-item">
              <h4>常见问题</h4>
              <ul>
                <li>图片未优化</li>
                <li>JavaScript阻塞渲染</li>
                <li>CSS未压缩</li>
                <li>缺乏缓存策略</li>
              </ul>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="sample-item">
              <h4>优化建议</h4>
              <ul>
                <li>压缩图片资源</li>
                <li>代码分割和懒加载</li>
                <li>启用Gzip压缩</li>
                <li>使用CDN加速</li>
              </ul>
            </div>
          </el-col>
        </el-row>
      </div>
    </el-card>

    <el-alert
      v-if="error"
      :title="error"
      type="error"
      :closable="false"
      show-icon
      class="error-alert">
      <template slot="default">
        <p>可能的原因：</p>
        <ul>
          <li>网络连接问题</li>
          <li>需要科学上网访问Google API</li>
          <li>URL格式不正确</li>
        </ul>
      </template>
    </el-alert>
  </div>
</template>

<script>
export default {
  name: 'Performance',
  data() {
    return {
      url: '',
      loading: false,
      error: '',
      warning: '',
      isMockData: false,
      scores: null,
      labData: [],
      opportunities: []
    }
  },
  methods: {
    async analyzePerformance() {
      if (!this.url) {
        this.$message.warning('请输入要分析的网址')
        return
      }

      if (!this.url.startsWith('http://') && !this.url.startsWith('https://')) {
        this.url = 'https://' + this.url
      }

      this.loading = true
      this.error = ''
      this.warning = ''
      this.isMockData = false
      this.scores = null
      this.labData = []
      this.opportunities = []

      try {
        const apiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(this.url)}&strategy=desktop&category=performance&category=accessibility&category=best-practices&category=seo`
        
        const response = await this.$http.get(apiUrl, { timeout: 30000 })
        
        if (response.data && response.data.lighthouseResult) {
          const result = response.data.lighthouseResult
          
          this.scores = {
            performance: Math.round(((result.categories.performance && result.categories.performance.score) || 0) * 100),
            accessibility: Math.round(((result.categories.accessibility && result.categories.accessibility.score) || 0) * 100),
            bestPractices: Math.round(((result.categories['best-practices'] && result.categories['best-practices'].score) || 0) * 100),
            seo: Math.round(((result.categories.seo && result.categories.seo.score) || 0) * 100)
          }

          this.labData = []
          const metrics = ['first-contentful-paint', 'speed-index', 'largest-contentful-paint', 'interactive', 'cumulative-layout-shift']
          
          metrics.forEach(metric => {
            const audit = result.audits[metric]
            if (audit) {
              this.labData.push({
                title: audit.title,
                value: audit.displayValue,
                score: this.getScoreDisplay(audit.score)
              })
            }
          })

          this.opportunities = []
          if (result.audits) {
            Object.keys(result.audits).forEach(key => {
              const audit = result.audits[key]
              if (audit.details && audit.details.type === 'opportunity' && audit.score !== 1) {
                this.opportunities.push({
                  title: audit.title,
                  description: audit.description,
                  displayValue: audit.displayValue || '未知',
                  details: this.extractDetails(audit.details)
                })
              }
            })
          }

          this.opportunities = this.opportunities.slice(0, 10)
        }
      } catch (err) {
        console.error('性能分析失败:', err)
        
        let errorMessage = '无法连接到Google PageSpeed Insights API'
        if (err.message) {
          errorMessage += ': ' + err.message
        }
        if (err.code === 'ECONNABORTED') {
          errorMessage = '请求超时，请检查网络连接'
        }
        if (err.response && err.response.status) {
          errorMessage += ' (HTTP状态码: ' + err.response.status + ')'
        }
        
        this.error = errorMessage
        this.warning = '由于无法获取实时数据，下方显示的是示例分析数据，仅供参考。'
        this.isMockData = true
        this.showMockData()
      } finally {
        this.loading = false
      }
    },

    showMockData() {
      this.scores = {
        performance: 75,
        accessibility: 85,
        bestPractices: 80,
        seo: 90
      }

      this.labData = [
        { title: '首次内容绘制', value: '2.5 s', score: '良好' },
        { title: '速度指数', value: '3.2 s', score: '良好' },
        { title: '最大内容绘制', value: '4.1 s', score: '需优化' },
        { title: '可交互时间', value: '5.0 s', score: '需优化' },
        { title: '累积布局偏移', value: '0.15', score: '良好' }
      ]

      this.opportunities = [
        {
          title: '优化图片',
          description: '正确格式化、压缩和调整图片大小可以节省大量字节。',
          displayValue: '节省约 500 KB',
          details: ['image1.jpg - 可优化 200 KB', 'image2.png - 可优化 300 KB']
        },
        {
          title: '减少未使用的JavaScript',
          description: '减少未使用的脚本可以减少活动字节数并缩短页面加载时间。',
          displayValue: '节省约 300 KB',
          details: ['vendor.js - 未使用 150 KB', 'app.js - 未使用 150 KB']
        },
        {
          title: '启用文本压缩',
          description: '压缩文本资源可以减少总网络字节数。',
          displayValue: '节省约 150 KB',
          details: ['建议启用 Gzip 或 Brotli 压缩']
        }
      ]
    },

    extractDetails(details) {
      if (!details || !details.items) return []
      
      return details.items.slice(0, 5).map(item => {
        if (item.url) return item.url
        if (item.label) return item.label
        return JSON.stringify(item)
      })
    },

    getScoreColor(score) {
      if (score >= 90) return { backgroundColor: '#0cce6b' }
      if (score >= 50) return { backgroundColor: '#ffa400' }
      return { backgroundColor: '#ff4e42' }
    },

    getScoreLabel(key) {
      const labels = {
        performance: '性能',
        accessibility: '可访问性',
        bestPractices: '最佳实践',
        seo: 'SEO'
      }
      return labels[key] || key
    },

    getScoreDisplay(score) {
      if (score === 1) return '优秀'
      if (score >= 0.9) return '优秀'
      if (score >= 0.5) return '良好'
      return '需优化'
    },

    getTagType(score) {
      if (score === '优秀') return 'success'
      if (score === '良好') return 'warning'
      return 'danger'
    }
  }
}
</script>

<style scoped>
.performance-container {
  padding: 20px;
}

.search-card {
  margin-bottom: 20px;
}

.tips {
  margin-top: 15px;
}

.score-card {
  text-align: center;
  margin-bottom: 20px;
}

.score-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.score-circle {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.score-value {
  color: white;
  font-size: 32px;
  font-weight: bold;
}

.score-label {
  font-size: 14px;
  color: #606266;
  font-weight: bold;
}

.opportunities-card {
  margin-top: 20px;
}

.opportunity-detail {
  padding: 10px;
}

.opportunity-detail ul {
  margin-top: 10px;
  padding-left: 20px;
}

.opportunity-detail li {
  margin-bottom: 5px;
  word-break: break-all;
}

.sample-card {
  margin-top: 20px;
}

.sample-content {
  color: #606266;
}

.sample-content h4 {
  color: #303133;
  margin-bottom: 10px;
}

.sample-item {
  padding: 15px;
  background: #f5f7fa;
  border-radius: 4px;
}

.sample-item ul {
  padding-left: 20px;
  margin: 0;
}

.sample-item li {
  margin-bottom: 5px;
}

.warning-alert {
  margin-top: 20px;
  margin-bottom: 20px;
}

.error-alert {
  margin-top: 20px;
}

.error-alert ul {
  margin-top: 10px;
  padding-left: 20px;
}
</style>
