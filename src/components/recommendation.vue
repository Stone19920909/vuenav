<template>
  <div class="recommendation-container">
    <el-card class="intro-card">
      <div slot="header">
        <span>智能内容推荐</span>
      </div>
      <div class="intro-content">
        <p>基于您的浏览行为和偏好，为您推荐相关内容。系统会自动追踪您的点击、搜索和停留时间等行为数据，不断优化推荐结果。</p>
        <el-row :gutter="20" class="stats-row">
          <el-col :span="6">
            <div class="stat-item">
              <div class="stat-value">{{ userStats.totalClicks }}</div>
              <div class="stat-label">总点击次数</div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-item">
              <div class="stat-value">{{ userStats.totalSearches }}</div>
              <div class="stat-label">搜索次数</div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-item">
              <div class="stat-value">{{ userStats.visitedPages }}</div>
              <div class="stat-label">访问页面数</div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-item">
              <div class="stat-value">{{ userStats.favoriteCategories }}</div>
              <div class="stat-label">偏好分类</div>
            </div>
          </el-col>
        </el-row>
      </div>
    </el-card>

    <el-row :gutter="20">
      <el-col :span="16">
        <el-card class="recommendations-card">
          <div slot="header">
            <span>为您推荐</span>
            <el-tag type="primary" size="small" style="margin-left: 10px;">基于行为分析</el-tag>
          </div>
          <el-row :gutter="20">
            <el-col :span="12" v-for="(item, index) in recommendedTools" :key="index">
              <div class="recommend-item" @click="trackClick(item, 'recommendation')">
                <el-card shadow="hover">
                  <div class="item-content">
                    <img :src="item.toolImg" :alt="item.toolName" class="item-image" v-if="item.toolImg">
                    <div class="item-info">
                      <h4>{{ item.toolName }}</h4>
                      <p>{{ item.toolDetails }}</p>
                      <el-tag size="small" :type="getCategoryType(item.category)">{{ item.category || '推荐' }}</el-tag>
                      <div class="match-score">
                        <span>匹配度:</span>
                        <el-progress :percentage="item.matchScore" :status="getProgressStatus(item.matchScore)" :stroke-width="8"></el-progress>
                      </div>
                    </div>
                  </div>
                </el-card>
              </div>
            </el-col>
          </el-row>
          <el-empty v-if="recommendedTools.length === 0" description="暂无推荐，开始浏览更多内容吧！"></el-empty>
        </el-card>

        <el-card class="trending-card" style="margin-top: 20px;">
          <div slot="header">
            <span>热门趋势</span>
            <el-tag type="warning" size="small" style="margin-left: 10px;">实时更新</el-tag>
          </div>
          <el-table :data="trendingData" style="width: 100%">
            <el-table-column type="index" label="排名" width="60">
              <template slot-scope="scope">
                <span :class="{'top-three': scope.$index < 3}">{{ scope.$index + 1 }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="toolName" label="工具名称"></el-table-column>
            <el-table-column prop="category" label="分类">
              <template slot-scope="scope">
                <el-tag size="small" :type="getCategoryType(scope.row.category)">{{ scope.row.category }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="clickCount" label="点击量"></el-table-column>
            <el-table-column prop="trend" label="趋势">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.trend === 'up'" type="success" size="small">
                  <i class="el-icon-arrow-up"></i> 上升
                </el-tag>
                <el-tag v-else-if="scope.row.trend === 'down'" type="danger" size="small">
                  <i class="el-icon-arrow-down"></i> 下降
                </el-tag>
                <el-tag v-else type="info" size="small">
                  <i class="el-icon-minus"></i> 持平
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>

      <el-col :span="8">
        <el-card class="behavior-card">
          <div slot="header">
            <span>行为追踪</span>
            <el-button type="text" size="small" @click="clearBehaviorData">清除数据</el-button>
          </div>
          <div class="behavior-content">
            <el-alert
              title="💡 如何生成行为数据？"
              type="info"
              :closable="false"
              show-icon
              style="margin-bottom: 15px;">
              <template slot="default">
                <p style="margin: 5px 0;">点击左侧推荐内容或首页的工具链接，系统会自动记录您的浏览行为。</p>
                <p style="margin: 5px 0;">行为数据越多，推荐越精准！</p>
              </template>
            </el-alert>
            <h4>最近浏览</h4>
            <div class="recent-list">
              <div class="recent-item" v-for="(item, index) in recentHistory" :key="index">
                <div class="recent-info">
                  <span class="recent-name">{{ item.toolName }}</span>
                  <span class="recent-time">{{ formatTime(item.timestamp) }}</span>
                </div>
                <el-tag size="mini">{{ item.action }}</el-tag>
              </div>
            </div>
            <el-empty v-if="recentHistory.length === 0" description="暂无浏览记录，点击推荐内容开始记录" :image-size="60"></el-empty>

            <h4 style="margin-top: 20px;">偏好分类</h4>
            <div class="category-list">
              <div class="category-item" v-for="(item, index) in categoryPreferences" :key="index">
                <div class="category-info">
                  <span class="category-name">{{ item.category }}</span>
                  <span class="category-count">{{ item.count }} 次</span>
                </div>
                <el-progress :percentage="item.percentage" :show-text="false" :stroke-width="6"></el-progress>
              </div>
            </div>
            <el-empty v-if="categoryPreferences.length === 0" description="暂无偏好数据" :image-size="60"></el-empty>

            <h4 style="margin-top: 20px;">搜索记录</h4>
            <div class="search-history">
              <el-tag 
                v-for="(item, index) in searchHistory" 
                :key="index"
                closable
                @close="removeSearchHistory(index)"
                style="margin: 5px;"
              >
                {{ item.keyword }}
              </el-tag>
            </div>
            <el-empty v-if="searchHistory.length === 0" description="暂无搜索记录" :image-size="60"></el-empty>
          </div>
        </el-card>

        <el-card class="similar-card" style="margin-top: 20px;">
          <div slot="header">
            <span>相似推荐</span>
          </div>
          <div class="similar-list">
            <div class="similar-item" v-for="(item, index) in similarItems" :key="index" @click="trackClick(item, 'similar')">
              <img :src="item.toolImg" :alt="item.toolName" v-if="item.toolImg">
              <div class="similar-info">
                <span class="similar-name">{{ item.toolName }}</span>
                <span class="similar-reason">{{ item.reason }}</span>
              </div>
            </div>
          </div>
          <el-empty v-if="similarItems.length === 0" description="暂无相似推荐" :image-size="60"></el-empty>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: 'Recommendation',
  data() {
    return {
      userStats: {
        totalClicks: 0,
        totalSearches: 0,
        visitedPages: 0,
        favoriteCategories: 0
      },
      recommendedTools: [],
      trendingData: [],
      recentHistory: [],
      categoryPreferences: [],
      searchHistory: [],
      similarItems: [],
      allTools: []
    }
  },
  created() {
    this.loadAllTools()
    this.loadBehaviorData()
    this.generateTrendingData()
  },
  methods: {
    loadAllTools() {
      this.$http.get('./static/tool.json').then(response => {
        if (response.data && response.data.result) {
          const result = response.data.result
          
          this.allTools = []
          
          if (result.result) {
            result.result.forEach(item => {
              item.category = '开发工具'
              this.allTools.push(item)
            })
          }
          
          if (result.home) {
            result.home.forEach(item => {
              item.category = '常用网站'
              this.allTools.push(item)
            })
          }
          
          if (result.project) {
            result.project.forEach(item => {
              item.category = '项目案例'
              this.allTools.push(item)
            })
          }
          
          if (result.vue) {
            result.vue.forEach(item => {
              item.category = 'Vue资源'
              this.allTools.push(item)
            })
          }
          
          if (result.entertainment) {
            result.entertainment.forEach(item => {
              item.category = '娱乐休闲'
              this.allTools.push(item)
            })
          }
        }
      })
    },

    loadBehaviorData() {
      try {
        const behaviorData = localStorage.getItem('userBehaviorData')
        if (behaviorData) {
          const data = JSON.parse(behaviorData)
          
          this.recentHistory = data.clickHistory || []
          this.searchHistory = data.searchHistory || []
          
          this.userStats.totalClicks = this.recentHistory.length
          this.userStats.totalSearches = this.searchHistory.length
          this.userStats.visitedPages = this.getUniquePages()
          
          this.analyzeCategoryPreferences()
          this.generateRecommendations()
          this.generateSimilarItems()
        } else {
          this.generateMockRecommendations()
          this.generateSimilarItems()
          this.setMockUserStats()
        }
      } catch (e) {
        console.error('加载行为数据失败:', e)
        this.generateMockRecommendations()
        this.generateSimilarItems()
        this.setMockUserStats()
      }
    },

    setMockUserStats() {
      this.userStats = {
        totalClicks: 12,
        totalSearches: 5,
        visitedPages: 8,
        favoriteCategories: 3
      }
    },

    getUniquePages() {
      const uniquePages = new Set()
      this.recentHistory.forEach(item => {
        if (item.toolName) {
          uniquePages.add(item.toolName)
        }
      })
      return uniquePages.size
    },

    analyzeCategoryPreferences() {
      const categoryCount = {}
      this.recentHistory.forEach(item => {
        if (item.category) {
          categoryCount[item.category] = (categoryCount[item.category] || 0) + 1
        }
      })

      this.categoryPreferences = Object.entries(categoryCount)
        .map(([category, count]) => ({
          category,
          count,
          percentage: 0
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5)

      const maxCount = this.categoryPreferences.length > 0 ? this.categoryPreferences[0].count : 1
      this.categoryPreferences.forEach(item => {
        item.percentage = Math.round((item.count / maxCount) * 100)
      })

      this.userStats.favoriteCategories = this.categoryPreferences.length
    },

    generateRecommendations() {
      if (this.allTools.length === 0) {
        this.generateMockRecommendations()
        return
      }

      const preferredCategories = this.categoryPreferences.map(c => c.category)
      
      const scoredTools = this.allTools.map(tool => {
        let score = 50

        if (preferredCategories.includes(tool.category)) {
          score += 30
        }

        const historyItem = this.recentHistory.find(h => h.toolId === tool.toolId)
        if (historyItem) {
          score -= 20
        } else {
          score += 10
        }

        score += Math.floor(Math.random() * 20)

        return {
          ...tool,
          matchScore: Math.min(100, Math.max(0, score))
        }
      })

      this.recommendedTools = scoredTools
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 6)
    },

    generateMockRecommendations() {
      this.recommendedTools = [
        {
          toolName: 'Vue.js 官方文档',
          toolDetails: 'Vue.js 渐进式JavaScript框架官方文档',
          toolImg: 'https://cn.vuejs.org/images/logo.png',
          category: 'Vue资源',
          matchScore: 95
        },
        {
          toolName: 'Element UI',
          toolDetails: '基于 Vue 2.0 的组件库',
          toolImg: 'https://element.eleme.cn/static/img/theme-colors/blue.png',
          category: 'Vue资源',
          matchScore: 88
        },
        {
          toolName: '掘金',
          toolDetails: '开发者社区，分享技术文章',
          toolImg: 'https://gold-cdn.xitu.io/images/app/logo.png',
          category: '常用网站',
          matchScore: 82
        },
        {
          toolName: 'CSDN',
          toolDetails: '专业IT技术社区',
          toolImg: 'http://img.25pp.com/uploadfile/soft/images/2015/0516/20150516082551569.jpg',
          category: '常用网站',
          matchScore: 75
        },
        {
          toolName: 'GitHub',
          toolDetails: '全球最大的代码托管平台',
          toolImg: 'https://timgsa.baidu.com/timg?image&quality=80&size=b9999_10000&sec=1542953778153&di=cfb766536d3181c72884cf06c6a69421&imgtype=0&src=http%3A%2F%2Fp0.so.qhimgs1.com%2Ft0161a0a49cc6678904.jpg',
          category: '常用网站',
          matchScore: 70
        },
        {
          toolName: 'JS美化工具',
          toolDetails: '压缩解压js代码',
          toolImg: 'https://tse1.mm.bing.net/th?id=OIP.lcufdZVhCmmiMIKXTPT71gAAAA&pid=Api&w=300&h=300&rs=1&p=0',
          category: '开发工具',
          matchScore: 65
        }
      ]
    },

    generateTrendingData() {
      this.trendingData = [
        { toolName: 'Vue.js 官方文档', category: 'Vue资源', clickCount: 1256, trend: 'up' },
        { toolName: 'GitHub', category: '常用网站', clickCount: 1089, trend: 'up' },
        { toolName: '掘金', category: '常用网站', clickCount: 956, trend: 'up' },
        { toolName: 'Element UI', category: 'Vue资源', clickCount: 823, trend: 'down' },
        { toolName: 'CSDN', category: '常用网站', clickCount: 756, trend: 'flat' },
        { toolName: 'JSON格式化', category: '开发工具', clickCount: 689, trend: 'up' },
        { toolName: '正则验证', category: '开发工具', clickCount: 523, trend: 'down' },
        { toolName: '知乎', category: '常用网站', clickCount: 489, trend: 'flat' }
      ]
    },

    generateSimilarItems() {
      if (this.recentHistory.length === 0) {
        this.similarItems = [
          {
            toolName: 'iView',
            toolDetails: '基于 Vue.js 的高质量UI组件库',
            toolImg: '',
            reason: '喜欢 Element UI 的用户也喜欢'
          },
          {
            toolName: 'React 官方文档',
            toolDetails: 'React 前端框架官方文档',
            toolImg: '',
            reason: '热门前端框架'
          },
          {
            toolName: '简书',
            toolDetails: '创作社区',
            toolImg: '',
            reason: '喜欢掘金的用户也喜欢'
          }
        ]
        return
      }

      const lastItem = this.recentHistory[0]
      this.similarItems = this.allTools
        .filter(t => t.category === lastItem.category && t.toolId !== lastItem.toolId)
        .slice(0, 3)
        .map(t => ({
          ...t,
          reason: `与 ${lastItem.toolName} 相似`
        }))
    },

    trackClick(item, source) {
      const clickRecord = {
        toolId: item.toolId,
        toolName: item.toolName,
        category: item.category,
        action: '点击',
        source: source,
        timestamp: Date.now()
      }

      try {
        let behaviorData = JSON.parse(localStorage.getItem('userBehaviorData') || '{}')
        if (!behaviorData.clickHistory) {
          behaviorData.clickHistory = []
        }
        behaviorData.clickHistory.unshift(clickRecord)
        behaviorData.clickHistory = behaviorData.clickHistory.slice(0, 50)
        localStorage.setItem('userBehaviorData', JSON.stringify(behaviorData))
        
        this.loadBehaviorData()
        
        if (item.toolLink) {
          window.open(item.toolLink, '_blank')
        }
      } catch (e) {
        console.error('记录点击行为失败:', e)
      }

      this.$message.success(`已记录您的偏好：${item.toolName}`)
    },

    clearBehaviorData() {
      this.$confirm('确定要清除所有行为数据吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        localStorage.removeItem('userBehaviorData')
        this.loadBehaviorData()
        this.$message.success('行为数据已清除')
      }).catch(() => {
        // 用户取消
      })
    },

    removeSearchHistory(index) {
      try {
        let behaviorData = JSON.parse(localStorage.getItem('userBehaviorData') || '{}')
        if (behaviorData.searchHistory) {
          behaviorData.searchHistory.splice(index, 1)
          localStorage.setItem('userBehaviorData', JSON.stringify(behaviorData))
          this.loadBehaviorData()
        }
      } catch (e) {
        console.error('删除搜索记录失败:', e)
      }
    },

    formatTime(timestamp) {
      const now = Date.now()
      const diff = now - timestamp
      
      if (diff < 60000) return '刚刚'
      if (diff < 3600000) return Math.floor(diff / 60000) + '分钟前'
      if (diff < 86400000) return Math.floor(diff / 3600000) + '小时前'
      if (diff < 604800000) return Math.floor(diff / 86400000) + '天前'
      
      const date = new Date(timestamp)
      return `${date.getMonth() + 1}/${date.getDate()}`
    },

    getCategoryType(category) {
      const typeMap = {
        '开发工具': 'primary',
        '常用网站': 'success',
        '项目案例': 'warning',
        'Vue资源': 'info',
        '娱乐休闲': 'danger'
      }
      return typeMap[category] || 'info'
    },

    getProgressStatus(score) {
      if (score >= 80) return 'success'
      if (score >= 60) return 'warning'
      return 'exception'
    }
  }
}
</script>

<style scoped>
.recommendation-container {
  padding: 20px;
}

.intro-card {
  margin-bottom: 20px;
}

.intro-content p {
  color: #606266;
  line-height: 1.6;
}

.stats-row {
  margin-top: 20px;
}

.stat-item {
  text-align: center;
  padding: 15px;
  background: #f5f7fa;
  border-radius: 8px;
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  color: #409eff;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-top: 5px;
}

.recommendations-card,
.trending-card,
.behavior-card,
.similar-card {
  margin-bottom: 20px;
}

.recommend-item {
  margin-bottom: 20px;
  cursor: pointer;
}

.item-content {
  display: flex;
  align-items: flex-start;
}

.item-image {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  margin-right: 15px;
  object-fit: cover;
}

.item-info h4 {
  margin: 0 0 8px 0;
  font-size: 16px;
  color: #303133;
}

.item-info p {
  margin: 0 0 10px 0;
  font-size: 13px;
  color: #606266;
  line-height: 1.4;
}

.match-score {
  margin-top: 10px;
}

.match-score span {
  font-size: 12px;
  color: #909399;
  margin-right: 10px;
}

.top-three {
  font-weight: bold;
  color: #409eff;
  font-size: 18px;
}

.behavior-content h4 {
  margin: 0 0 15px 0;
  font-size: 14px;
  color: #303133;
  border-bottom: 1px solid #ebeef5;
  padding-bottom: 10px;
}

.recent-list {
  max-height: 200px;
  overflow-y: auto;
}

.recent-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #f5f5f5;
}

.recent-info {
  flex: 1;
  min-width: 0;
}

.recent-name {
  display: block;
  font-size: 13px;
  color: #303133;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.recent-time {
  display: block;
  font-size: 11px;
  color: #c0c4cc;
}

.category-list {
  max-height: 200px;
  overflow-y: auto;
}

.category-item {
  margin-bottom: 15px;
}

.category-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
}

.category-name {
  font-size: 13px;
  color: #303133;
}

.category-count {
  font-size: 12px;
  color: #909399;
}

.search-history {
  display: flex;
  flex-wrap: wrap;
}

.similar-list {
  max-height: 300px;
  overflow-y: auto;
}

.similar-item {
  display: flex;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #f5f5f5;
  cursor: pointer;
  transition: background 0.3s;
}

.similar-item:hover {
  background: #f5f7fa;
}

.similar-item img {
  width: 40px;
  height: 40px;
  border-radius: 6px;
  margin-right: 12px;
  object-fit: cover;
}

.similar-info {
  flex: 1;
  min-width: 0;
}

.similar-name {
  display: block;
  font-size: 13px;
  color: #303133;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.similar-reason {
  display: block;
  font-size: 11px;
  color: #909399;
}
</style>
