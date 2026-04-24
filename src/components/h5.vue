<template>
   <div class="h5Content" id="top" ref="viewBox" v-loading.fullscreen.lock="fullscreenLoading">
       <div class="header-wrapper">
           <div class="logoLeft">
               <img src="./../../static/img/logo1.png" class="logoImg" alt="logo">
           </div>
           <div class="header-actions">
               <el-button type="text" class="theme-btn" @click="showThemePanel = !showThemePanel">
                   <i class="el-icon-brush"></i>
               </el-button>
           </div>
       </div>
       <div class="headerSeach">
           <el-input class="searchInput" v-model="search" placeholder="搜索..." @keyup.enter.native="bingSearch()"></el-input>
           <el-button class="searchBtn" @click="bingSearch">
               <i class="el-icon-search"></i>
           </el-button>
       </div>
       <div class="bannerBack">
           <img :src="banner" alt="banner">
       </div>

       <div id="commonly" class="toolBack section-animate">
           <p><i class="el-icon-date section-icon"></i>常用</p>
           <ul class="toolList">
               <li v-for="(item,index) in toolArr.home" :key="index">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
           </ul>
       </div>
       <div class="toolBack section-animate">
           <p><i class="el-icon-date section-icon"></i>vue</p>
           <ul class="toolList">
               <li v-for="(item,index) in toolArr.vue" :key="index">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
           </ul>
       </div>
       <div class="toolBack section-animate">
           <p><i class="el-icon-date section-icon"></i>微信</p>
           <ul class="toolList">
               <li v-for="(item,index) in toolArr.wechart" :key="index">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
           </ul>
       </div>
       <div class="toolBack section-animate">
           <p><i class="el-icon-date section-icon"></i>友链</p>
           <ul class="toolList">
               <li v-for="(item,index) in toolArr.link" :key="index">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
           </ul>
       </div>
       <div class="toolBack section-animate">
           <p><i class="el-icon-date section-icon"></i>娱乐</p>
           <ul class="toolList">
               <li v-for="(item,index) in toolArr.entertainment" :key="index">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
           </ul>
       </div>
       <div id="tool" class="toolBack section-animate">
            <p><i class="el-icon-goods section-icon"></i>工具</p>
           <ul class="toolList">
               <li v-for="(item,index) in toolArr.result" :key="index">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
           </ul>
       </div>
       <div id="product" class="toolBack section-animate">
          <p><i class="el-icon-edit-outline section-icon"></i>项目</p>
           <ul class="toolList">
               <li v-for="(item,index) in toolArr.project" :key="index">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
               <li v-for="(item,index2) in toolArr.xiaozi" :key="index2+30">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
               <li v-for="(item,index3) in toolArr.pilipa" :key="index3+50">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
               <li v-for="(item,index4) in toolArr.wechartProject" :key="index4+80">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
           </ul>
       </div>
       <div id="chat" class="toolBack section-animate">
           <p><i class="el-icon-message section-icon"></i>陪聊</p>
           <iframe :src="src"></iframe>
           <p class="copy">Copy©2019 dlq.CN Hou mian Do Shi Xia Bian De</p>
       </div>

       <div class="toolBack section-animate">
           <p><i class="el-icon-chat-dot-round section-icon"></i>QQ群：564029328</p>
           <div class="info-section">
               <a target="_blank" href="http://qm.qq.com/cgi-bin/qm/qr?k=_L5dAL0F86CYxC12Vsu0J8_wodMLOP8x">
                   <img border="0" src="http://pub.idqqimg.com/wpa/images/group.png" alt="QQ群" title="QQ群">
               </a>
           </div>
       </div>

       <div class="toolBack section-animate">
           <p><i class="el-icon-chat-dot-round section-icon"></i>微信公众号</p>
           <div class="info-section">
               <img src="./../../static/img/wechart.jpg" class="wechart-img" alt="公众号: 学前端呢" title="公众号: 学前端呢">
               <p class="wechat-details">扫码关注不迷路</p>
           </div>
       </div>

       <div class="toolBack section-animate ad-section">
           <p><i class="el-icon-bell section-icon"></i>广告招租</p>
           <div class="info-section">
               <img src="./../../static/img/Advertisement.gif" class="ad-img" alt="邮箱联系:dailiqiang_6@163.com" title="邮箱联系:dailiqiang_6@163.com">
           </div>
       </div>

       <div class="footer-nav">
           <ul>
               <li :class="navItems[0].activeClass" @click="navigateTo(0)">
                   <i :class="navItems[0].icon"></i>
                   <span>{{ navItems[0].label }}</span>
               </li>
               <li :class="navItems[1].activeClass" @click="navigateTo(1)">
                   <i :class="navItems[1].icon"></i>
                   <span>{{ navItems[1].label }}</span>
               </li>
               <li :class="navItems[2].activeClass" @click="navigateTo(2)">
                   <i :class="navItems[2].icon"></i>
                   <span>{{ navItems[2].label }}</span>
               </li>
               <li :class="navItems[3].activeClass" @click="navigateTo(3)">
                   <i :class="navItems[3].icon"></i>
                   <span>{{ navItems[3].label }}</span>
               </li>
           </ul>
       </div>

       <transition name="fade">
           <div v-if="showThemePanel" class="theme-panel-overlay" @click="showThemePanel = false">
               <div class="theme-panel" @click.stop>
                   <div class="theme-panel-header">
                       <span>主题设置</span>
                       <el-button type="text" @click="showThemePanel = false">
                           <i class="el-icon-close"></i>
                       </el-button>
                   </div>
                   <div class="theme-panel-content">
                       <div class="theme-section">
                           <h4>预设主题</h4>
                           <div class="preset-themes">
                               <div
                                   v-for="(theme, index) in PRESET_THEMES"
                                   :key="index"
                                   class="preset-theme-item"
                                   :class="{ active: isCurrentTheme(theme.colors) }"
                                   @click="applyPresetTheme(theme.colors)"
                               >
                                   <div class="theme-preview" :style="getThemePreviewStyle(theme.colors)"></div>
                                   <span>{{ theme.name }}</span>
                               </div>
                           </div>
                       </div>
                       <div class="theme-section">
                           <h4>自定义颜色</h4>
                           <div class="color-picker-group">
                               <div class="color-picker-item">
                                   <label>主色调</label>
                                   <div class="color-input-wrapper">
                                       <input type="color" v-model="customTheme.primaryColor" @change="applyCustomTheme">
                                       <span class="color-value">{{ customTheme.primaryColor }}</span>
                                   </div>
                               </div>
                               <div class="color-picker-item">
                                   <label>强调色</label>
                                   <div class="color-input-wrapper">
                                       <input type="color" v-model="customTheme.accentColor" @change="applyCustomTheme">
                                       <span class="color-value">{{ customTheme.accentColor }}</span>
                                   </div>
                               </div>
                           </div>
                       </div>
                       <div class="theme-actions">
                           <el-button type="primary" @click="applyCustomTheme">应用</el-button>
                           <el-button @click="resetTheme">重置</el-button>
                       </div>
                   </div>
               </div>
           </div>
       </transition>
   </div>
</template>

<script>
import {
    PRESET_THEMES,
    DEFAULT_THEME,
    getCurrentTheme,
    updateTheme,
    resetToDefault
} from '../utils/theme'

export default {
  name: 'H5Page',
    data() {
        return {
            fullscreenLoading: false,
            ins: null,
            toolArr: [],
            scroll: '',
            src: 'http://wogeshi.lidongliang4444.cn/04tulingRobot/',
            bannerArr: [
                'http://5b0988e595225.cdn.sohucs.com/images/20180720/8bca9fad003a49f997dcdbcfdcba1f5b.gif',
                'http://5b0988e595225.cdn.sohucs.com/images/20180720/8bca9fad003a49f997dcdbcfdcba1f5b.gif',
                'http://pic80.nipic.com/file/20151014/21854933_174850826943_2.jpg',
                'http://pic34.nipic.com/20131105/14591546_145629603118_2.jpg'
            ],
            banner: 'http://pic.qqtn.com/up/2015-8/2015081016243210505.png',
            search: '',
            showThemePanel: false,
            PRESET_THEMES: PRESET_THEMES,
            customTheme: { ...DEFAULT_THEME },
            navItems: [
                { id: 0, label: '常用', icon: 'el-icon-date', target: '#commonly', isTop: false },
                { id: 1, label: '工具', icon: 'el-icon-goods', target: '#tool', isTop: false },
                { id: 2, label: '项目', icon: 'el-icon-edit-outline', target: '#product', isTop: false },
                { id: 3, label: '陪聊', icon: 'el-icon-message', target: '#chat', isTop: false }
            ],
            currentNavIndex: 0
        }
    },
    computed: {
        navItemsWithState() {
            return this.navItems.map((item, index) => ({
                ...item,
                activeClass: this.currentNavIndex === index ? 'active' : '',
                icon: this.currentNavIndex === index && this.isAtSection(item.target) ? 'el-icon-arrow-up' : item.icon,
                label: this.currentNavIndex === index && this.isAtSection(item.target) ? '回顶' : item.label
            }))
        }
    },
    created() {
        this.customTheme = { ...getCurrentTheme() }
    },
    methods: {
        active(num) {
            this.ins = num
        },
        navigateTo(index) {
            const item = this.navItems[index]
            const targetElement = document.querySelector(item.target)
            
            if (this.currentNavIndex === index && this.isAtSection(item.target)) {
                this.scrollToTop()
                return
            }
            
            this.currentNavIndex = index
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' })
            }
        },
        isAtSection(selector) {
            const element = document.querySelector(selector)
            if (!element) return false
            const rect = element.getBoundingClientRect()
            return rect.top <= 100 && rect.bottom >= 0
        },
        scrollToTop() {
            const topElement = document.getElementById('top')
            if (topElement) {
                topElement.scrollIntoView({ behavior: 'smooth' })
            }
        },
        bingSearch() {
            if (this.search.trim()) {
                window.location.href = 'https://cn.bing.com/search?q=' + encodeURIComponent(this.search)
            }
        },
        getToolJson() {
            this.$http.get('static/tool.json', {}).then(function(result) {
                this.fullscreenLoading = false
                this.toolArr = result.data
            }.bind(this))
        },
        handleScroll() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop
            const sections = [
                { selector: '#commonly', index: 0 },
                { selector: '#tool', index: 1 },
                { selector: '#product', index: 2 },
                { selector: '#chat', index: 3 }
            ]
            
            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i]
                const element = document.querySelector(section.selector)
                if (element) {
                    const rect = element.getBoundingClientRect()
                    if (rect.top <= 150) {
                        this.currentNavIndex = section.index
                        break
                    }
                }
            }
        },
        isCurrentTheme(colors) {
            const current = getCurrentTheme()
            return current.primaryColor === colors.primaryColor
        },
        applyPresetTheme(colors) {
            this.customTheme = { ...colors }
            updateTheme(colors)
        },
        applyCustomTheme() {
            updateTheme(this.customTheme)
        },
        resetTheme() {
            this.customTheme = { ...resetToDefault() }
        },
        getThemePreviewStyle(colors) {
            return {
                background: `linear-gradient(135deg, ${colors.primaryColor} 0%, ${colors.accentColor} 100%)`
            }
        }
    },
    mounted() {
        this.fullscreenLoading = true
        window.addEventListener('scroll', this.handleScroll, true)
        this.getToolJson()
    },
    beforeDestroy() {
        window.removeEventListener('scroll', this.handleScroll, true)
    }
}
</script>

<style>
ul {
    list-style: none;
    padding: 0;
    margin: 0;
}

a, a:hover, a:active, a:visited, a:link, a:focus {
    -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
    -webkit-tap-highlight-color: transparent;
    outline: none;
    background: none;
    text-decoration: none;
}

.h5Content {
    margin-top: -85px;
    padding: 15px;
    padding-bottom: 80px;
    min-height: 100vh;
    box-sizing: border-box;
}

.header-wrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
}

.logoLeft {
    text-align: left;
}

.logoImg {
    width: 100px;
    max-width: 136px;
    margin-bottom: 5px;
}

.theme-btn {
    font-size: 20px;
    color: var(--primary-color);
    padding: 5px;
}

.headerSeach {
    width: 100%;
    margin: 0 0 15px 0;
    display: flex;
    gap: 8px;
}

.searchInput {
    flex: 1;
    margin: 0;
}

.searchInput >>> .el-input__inner {
    border: 2px solid var(--primary-color);
    border-radius: 25px;
    height: 44px;
    padding: 0 20px;
    font-size: 15px;
}

.searchInput >>> .el-input__inner:hover,
.searchInput >>> .el-input__inner:focus {
    border-color: var(--primary-dark);
}

.searchBtn {
    width: auto;
    min-width: 50px;
    margin: 0;
    text-align: center;
    border: none;
    background: var(--primary-color);
    color: #fff;
    border-radius: 25px;
    padding: 0 18px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    transition: background-color 0.2s ease;
}

.searchBtn:hover {
    background: var(--primary-dark);
}

.bannerBack {
    width: 100%;
    margin-top: 10px;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.bannerBack img {
    width: 100%;
    height: auto;
    min-height: 120px;
    display: block;
}

.footer-nav {
    width: 100%;
    position: fixed;
    bottom: 0;
    left: 0;
    z-index: 100;
    background: #fff;
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
}

.footer-nav ul {
    list-style: none;
    display: flex;
    padding: 5px 0;
    margin: 0;
    background: #fff;
}

.footer-nav ul li {
    flex: 1;
    height: 55px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    position: relative;
}

.footer-nav ul li i {
    font-size: 22px;
    color: var(--text-secondary);
    margin-bottom: 2px;
    transition: color 0.2s ease;
}

.footer-nav ul li span {
    font-size: 11px;
    color: var(--text-secondary);
    transition: color 0.2s ease;
}

.footer-nav ul li.active i {
    color: var(--primary-color);
}

.footer-nav ul li.active span {
    color: var(--primary-color);
    font-weight: 500;
}

.footer-nav ul li::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 40px;
    height: 3px;
    background: var(--primary-color);
    border-radius: 0 0 3px 3px;
    opacity: 0;
    transition: opacity 0.2s ease;
}

.footer-nav ul li.active::before {
    opacity: 1;
}

.toolBack {
    background: #fff;
    text-align: left;
    padding: 0 15px;
    margin-top: 15px;
    border: 1px solid #eee;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    border-radius: 10px;
    overflow: hidden;
}

.toolBack p {
    padding: 12px 0;
    margin: 0;
    border-bottom: 1px dashed #eee;
    font-size: 15px;
    font-weight: 600;
    color: var(--text-primary);
    display: flex;
    align-items: center;
}

.toolBack p .section-icon {
    font-size: 18px;
    color: var(--primary-color);
    margin-right: 10px;
}

.toolList {
    text-align: left;
    background: #fff;
    padding: 8px 0;
}

.toolList li {
    display: inline-block;
    width: 25%;
    min-height: 44px;
    line-height: 44px;
    text-align: center;
    box-sizing: border-box;
    padding: 2px;
}

.toolList li a {
    color: var(--text-secondary);
    font-size: 13px;
    display: block;
    padding: 0 4px;
    border-radius: 4px;
    transition: all 0.2s ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.toolList li a:active {
    background: var(--primary-alpha);
    color: var(--primary-color);
}

iframe {
    width: 100%;
    height: 500px;
    border: none;
    border-radius: 8px;
}

#chat .copy {
    font-size: 13px;
    text-align: center;
    border: none;
    margin: 15px 0;
    color: var(--text-muted);
}

.info-section {
    padding: 15px 0;
    text-align: center;
}

.info-section a {
    display: inline-block;
}

.wechart-img {
    width: 60%;
    max-width: 200px;
    border-radius: 8px;
}

.wechat-details {
    margin: 10px 0 0 0;
    color: var(--text-secondary);
    font-size: 14px;
}

.ad-section {
    padding: 0;
    overflow: hidden;
}

.ad-section p {
    margin: 0;
}

.ad-img {
    width: 100%;
    display: block;
}

.section-animate {
    animation: fadeInUp 0.4s ease forwards;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.2s ease;
}

.fade-enter,
.fade-leave-to {
    opacity: 0;
}

.theme-panel-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1000;
    display: flex;
    justify-content: flex-end;
    align-items: stretch;
}

.theme-panel {
    width: 85%;
    max-width: 400px;
    background: #fff;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    animation: slideInRight 0.3s ease;
}

@keyframes slideInRight {
    from {
        transform: translateX(100%);
    }
    to {
        transform: translateX(0);
    }
}

.theme-panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 20px;
    border-bottom: 1px solid #eee;
    font-size: 16px;
    font-weight: bold;
}

.theme-panel-content {
    padding: 20px;
    overflow-y: auto;
    flex: 1;
}

.theme-section {
    margin-bottom: 25px;
}

.theme-section h4 {
    margin: 0 0 15px 0;
    font-size: 14px;
    color: var(--text-secondary);
    font-weight: normal;
}

.preset-themes {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
}

.preset-theme-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    padding: 8px;
    border-radius: 8px;
    transition: all 0.2s ease;
}

.preset-theme-item:hover {
    background: var(--primary-alpha);
}

.preset-theme-item.active {
    background: var(--primary-alpha);
    box-shadow: 0 0 0 2px var(--primary-color);
}

.theme-preview {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    margin-bottom: 6px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.preset-theme-item span {
    font-size: 11px;
    color: var(--text-secondary);
}

.color-picker-group {
    display: flex;
    gap: 20px;
}

.color-picker-item {
    display: flex;
    flex-direction: column;
}

.color-picker-item label {
    font-size: 13px;
    color: var(--text-secondary);
    margin-bottom: 8px;
}

.color-input-wrapper {
    display: flex;
    align-items: center;
    gap: 10px;
}

.color-input-wrapper input[type="color"] {
    width: 40px;
    height: 40px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    padding: 0;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.color-input-wrapper .color-value {
    font-size: 12px;
    color: var(--text-muted);
    font-family: monospace;
}

.theme-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 20px;
    padding-top: 20px;
    border-top: 1px solid #eee;
}

@media screen and (max-width: 480px) {
    .h5Content {
        padding: 10px;
        padding-bottom: 70px;
    }
    
    .logoImg {
        width: 80px;
    }
    
    .searchInput >>> .el-input__inner {
        height: 40px;
        padding: 0 15px;
        font-size: 14px;
    }
    
    .searchBtn {
        height: 40px;
        padding: 0 15px;
        font-size: 14px;
    }
    
    .toolList li {
        width: 33.33%;
        min-height: 40px;
        line-height: 40px;
    }
    
    .toolList li a {
        font-size: 12px;
    }
    
    .toolBack p {
        font-size: 14px;
        padding: 10px 0;
    }
    
    .footer-nav ul li {
        height: 50px;
    }
    
    .footer-nav ul li i {
        font-size: 20px;
    }
    
    .footer-nav ul li span {
        font-size: 10px;
    }
    
    .preset-themes {
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
    }
    
    .color-picker-group {
        flex-direction: column;
        gap: 15px;
    }
    
    iframe {
        height: 400px;
    }
}

@media screen and (max-width: 360px) {
    .toolList li {
        width: 50%;
    }
    
    .preset-themes {
        grid-template-columns: repeat(2, 1fr);
    }
    
    .bannerBack img {
        min-height: 100px;
    }
}

@media screen and (min-width: 768px) {
    .h5Content {
        max-width: 768px;
        margin: -85px auto 0;
        padding: 20px;
        padding-bottom: 90px;
    }
    
    .logoImg {
        width: 120px;
    }
    
    .toolList li {
        width: 20%;
    }
    
    .footer-nav {
        max-width: 768px;
        left: 50%;
        transform: translateX(-50%);
        border-radius: 15px 15px 0 0;
    }
}
</style>
