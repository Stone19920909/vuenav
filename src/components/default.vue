<template>
    <el-row class="main-container">
        <el-col class="colRela" :xs="24" :sm="22" :md="18" :lg="16" :xl="14" :offset="0">
            <div class="header-wrapper">
                <img src="./../../static/img/logo1.png" class="logo" alt="logo">
                <div class="header-actions">
                    <el-button type="text" class="theme-btn" @click="showThemePanel = !showThemePanel">
                        <i class="el-icon-brush"></i> 主题
                    </el-button>
                </div>
            </div>
            <div class="headerSeach">
                <el-input class="searchInput" v-model="search" placeholder="搜索..." @keyup.enter.native="bingSearch()"></el-input>
                <el-button class="searchBtn" @click="bingSearch">
                    <i class="el-icon-search"></i>
                </el-button>
            </div>
            <el-tabs type="border-card" v-model="tactiveName" class="main-tabs">
                <el-tab-pane>
                    <span slot="label"><i class="el-icon-menu"></i> 主页</span>
                    <Home></Home>
                </el-tab-pane>
                <el-tab-pane>
                    <span slot="label"><i class="el-icon-date"></i> 工具</span>
                    <Tool></Tool>
                </el-tab-pane>
                <el-tab-pane>
                    <span slot="label"><i class="el-icon-tickets"></i> 项目</span>
                    <Project></Project>
                </el-tab-pane>
                <el-tab-pane>
                    <span slot="label"><i class="el-icon-tickets"></i> 机器人</span>
                    <Robot></Robot>
                </el-tab-pane>
            </el-tabs>
        </el-col>
        <el-col :xs="24" :sm="22" :md="6" :lg="6" :xl="4" class="rightInfo">
            <el-card class="box-card">
                <div slot="header" class="clearfix">
                    <span>QQ群：564029328</span>
                </div>
                <div class="text item infoPage">
                    <a target="_blank" href="http://qm.qq.com/cgi-bin/qm/qr?k=_L5dAL0F86CYxC12Vsu0J8_wodMLOP8x">
                        <img data-v-61f05754="" border="0" src="http://pub.idqqimg.com/wpa/images/group.png" alt="QQ群" title="QQ群">
                    </a>
                </div>
            </el-card>
            <el-card class="box-card group">
                <div slot="header" class="clearfix">
                    <span>微信公众号</span>
                </div>
                <div class="text item infoPage">
                    <img src="./../../static/img/wechart.jpg" class="wechart" alt="公众号: 学前端呢" title="公众号: 学前端呢">
                    <p class="wechatDetals">扫码关注不迷路</p>
                </div>
            </el-card>
            <el-card class="box-card advertisement">
                <img src="./../../static/img/Advertisement.gif" class="adImg" alt="邮箱联系:dailiqiang_6@163.com" title="邮箱联系:dailiqiang_6@163.com">
            </el-card>
            <img src="./../../static/img/top.png" class="back-top small" @click="backTop()" v-show="backTopShow" alt="去顶部" title="去顶部">
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="footer-col">
            <footer class="bg-color">
                <div class="info">
                    <div>DeLyQiang Web Navigation</div>
                    <div>前端技术导航，关注前端动态，分享、交流、保持友善。</div>
                    <div class="mHide">欢迎关注公众号: 学前端呢</div>
                    <div class="mHide">
                        <a>DeLyQiang</a>　　　&copy;2018 DeLyQiang Web Navigation v1.0
                    </div>
                    <div class="mHide">
                        <a href="mailto:dailiqiang_6@163.com">商业合作联系邮箱: dailiqiang_6@163.com</a>
                    </div>
                </div>
                <div class="info">
                    <div>微信公众号</div>
                    <div>
                        <img src="./../../static/img/wechart.jpg" class="wechart" alt="扫码关注不迷路,公众号:学前端呢" title="扫码关注不迷路,公众号:学前端呢">
                    </div>
                </div>
            </footer>
        </el-col>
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
                                <div class="color-picker-item">
                                    <label>选中色</label>
                                    <div class="color-input-wrapper">
                                        <input type="color" v-model="customTheme.selectionBg" @change="applyCustomTheme">
                                        <span class="color-value">{{ customTheme.selectionBg }}</span>
                                    </div>
                                </div>
                                <div class="color-picker-item">
                                    <label>滚动条</label>
                                    <div class="color-input-wrapper">
                                        <input type="color" v-model="customTheme.scrollbarThumb" @change="applyCustomTheme">
                                        <span class="color-value">{{ customTheme.scrollbarThumb }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="theme-actions">
                            <el-button type="primary" @click="applyCustomTheme">应用</el-button>
                            <el-button @click="resetTheme">重置默认</el-button>
                        </div>
                    </div>
                </div>
            </div>
        </transition>
    </el-row>
</template>

<script>
import Info from './info'
import Tool from './tool'
import Home from './home'
import Project from './project'
import Robot from './robot'
import {
    PRESET_THEMES,
    DEFAULT_THEME,
    getCurrentTheme,
    updateTheme,
    resetToDefault,
    applyTheme
} from '../utils/theme'

export default {
    components: { Info, Tool, Home, Project, Robot },
    data() {
        return {
            tactiveName: '',
            backTopShow: false,
            showThemePanel: false,
            PRESET_THEMES: PRESET_THEMES,
            customTheme: { ...DEFAULT_THEME },
            search: ''
        }
    },
    created() {
        this.customTheme = { ...getCurrentTheme() }
    },
    mounted() {
        window.addEventListener('scroll', this.handleScroll)
    },
    beforeDestroy() {
        window.removeEventListener('scroll', this.handleScroll)
    },
    methods: {
        infoPage() {
            this.tactiveName = 'second'
        },
        backTop() {
            let back = setInterval(() => {
                if (document.body.scrollTop || document.documentElement.scrollTop) {
                    document.body.scrollTop -= 100
                    document.documentElement.scrollTop -= 100
                } else {
                    clearInterval(back)
                }
            })
        },
        handleScroll() {
            if (document.documentElement.scrollTop + document.body.scrollTop > 100) {
                this.backTopShow = true
            } else {
                this.backTopShow = false
            }
        },
        bingSearch() {
            if (this.search.trim()) {
                window.location.href = 'https://cn.bing.com/search?q=' + encodeURIComponent(this.search)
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
    }
}
</script>

<style>
.main-container {
    display: flex;
    flex-direction: row;
    justify-content: center;
    width: 100%;
    flex-wrap: wrap;
    padding: 0 15px;
    box-sizing: border-box;
}

.header-wrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.theme-btn {
    font-size: 14px;
    color: var(--primary-color);
}

.theme-btn:hover {
    color: var(--primary-dark);
}

.headerSeach {
    width: 100%;
    margin: 0 0 20px 0;
    display: flex;
    gap: 10px;
}

.searchInput {
    flex: 1;
    margin: 0;
}

.searchInput >>> .el-input__inner {
    border: 2px solid var(--primary-color);
    border-radius: 25px;
    height: 46px;
    padding: 0 20px;
    font-size: 15px;
}

.searchInput >>> .el-input__inner:hover,
.searchInput >>> .el-input__inner:focus {
    border-color: var(--primary-dark);
}

.searchBtn {
    width: auto;
    min-width: 60px;
    margin: 0;
    text-align: center;
    border: none;
    background: var(--primary-color);
    color: #fff;
    border-radius: 25px;
    padding: 0 25px;
    height: 46px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    transition: background-color 0.2s ease;
}

.searchBtn:hover {
    background: var(--primary-dark);
}

.colRela {
    position: relative;
    margin-bottom: 145px;
}

.logo {
    width: 100px;
    max-width: 136px;
    transition: all 1.6s cubic-bezier(0.17, 0.67, 0.62, 1.22);
}

.logo:hover {
    transform: rotate(360deg);
}

.main-tabs >>> .el-tabs__nav-scroll {
    overflow: hidden;
    background-color: var(--primary-color) !important;
}

.main-tabs >>> .el-tabs--border-card > .el-tabs__header .el-tabs__item.is-active {
    color: var(--primary-color) !important;
    font-weight: bold;
}

.main-tabs >>> .el-tabs--border-card > .el-tabs__header .el-tabs__item {
    color: #fff !important;
}

.main-tabs >>> .el-tabs--border-card > .el-tabs__header .el-tabs__item:not(.is-disabled):hover {
    color: #fff !important;
}

.main-tabs >>> .el-tabs--border-card > .el-tabs__header .el-tabs__item.is-active:hover {
    color: var(--primary-color) !important;
}

.rightInfo {
    margin-left: 15px;
}

.box-card >>> .el-card__header {
    padding: 9px 20px;
    border-bottom: 1px solid #ebeef5;
    box-sizing: border-box;
    background: var(--primary-color);
    color: #fff;
    font-size: 14px;
}

.box-card >>> .el-card__body {
    color: var(--primary-color);
    font-size: 14px;
    padding: 9px 20px;
}

.infoPage {
    cursor: pointer;
}

.group {
    margin-top: 20px;
}

.wechart {
    width: 60%;
    max-width: 200px;
}

.wechatDetals {
    margin: 0;
}

.advertisement {
    margin-top: 20px;
    cursor: pointer;
}

.advertisement >>> .el-card__body {
    padding: 0;
}

.adImg {
    width: 100%;
}

.back-top {
    position: fixed;
    right: 5%;
    bottom: 150px;
    width: 50px;
    max-width: 85px;
    opacity: 0.5;
    cursor: pointer;
    z-index: 100;
    transition: opacity 0.3s ease;
}

.back-top:hover {
    opacity: 1;
}

.footer-col {
    margin-top: 30px;
}

footer {
    width: 100%;
    min-height: 120px;
    color: #fff;
    padding: 20px 15px;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    justify-content: center;
    flex-wrap: wrap;
    margin-top: 20px;
}

footer a {
    color: #fff;
}

footer .info {
    width: 100%;
    max-width: 400px;
    text-align: left;
    font-size: 12px;
    line-height: 20px;
    padding: 10px;
    box-sizing: border-box;
}

.bg-color {
    background-color: var(--primary-color);
}

.info .wechart {
    width: 80px;
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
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
    justify-content: center;
    align-items: center;
}

.theme-panel {
    width: 90%;
    max-width: 500px;
    max-height: 80vh;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    display: flex;
    flex-direction: column;
    overflow: hidden;
}

.theme-panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 20px;
    border-bottom: 1px solid #eee;
    font-size: 16px;
    font-weight: bold;
    color: var(--text-primary);
}

.theme-panel-content {
    padding: 20px;
    overflow-y: auto;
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
    gap: 15px;
}

.preset-theme-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    padding: 8px;
    border-radius: 6px;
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
    width: 40px;
    height: 40px;
    border-radius: 50%;
    margin-bottom: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.preset-theme-item span {
    font-size: 12px;
    color: var(--text-secondary);
}

.color-picker-group {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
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
    border-radius: 4px;
    cursor: pointer;
    padding: 0;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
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

@media screen and (max-width: 1400px) {
    .back-top {
        right: 2%;
        width: 45px;
    }
}

@media screen and (max-width: 1200px) {
    .main-container {
        padding: 0 10px;
    }

    .colRela {
        margin-bottom: 80px;
    }

    .logo {
        width: 90px;
    }

    .back-top {
        width: 40px;
        bottom: 100px;
    }

    footer .info {
        max-width: 350px;
    }
}

@media screen and (max-width: 992px) {
    .colRela {
        margin-bottom: 15px;
    }

    .rightInfo {
        margin-bottom: 70px;
        margin-left: 0;
        margin-top: 20px;
    }

    .mHide {
        display: none;
    }

    .logo {
        width: 80px;
    }

    .back-top {
        width: 35px;
        bottom: 80px;
        right: 10px;
    }

    footer {
        padding: 15px 10px;
    }

    footer .info {
        width: 100%;
        max-width: 100%;
        padding: 5px;
    }

    .preset-themes {
        grid-template-columns: repeat(3, 1fr);
    }
}

@media screen and (max-width: 768px) {
    .main-container {
        padding: 0 5px;
    }

    .logo {
        width: 70px;
    }

    .header-wrapper {
        margin-bottom: 15px;
    }

    .preset-themes {
        grid-template-columns: repeat(2, 1fr);
    }

    .color-picker-group {
        grid-template-columns: 1fr;
    }

    .theme-panel {
        width: 95%;
        max-height: 90vh;
    }
}

@media screen and (max-width: 576px) {
    .main-container {
        padding: 0 3px;
    }

    .logo {
        width: 60px;
    }

    .back-top {
        width: 30px;
        bottom: 70px;
        right: 8px;
    }

    footer {
        padding: 10px 5px;
        text-align: center;
    }

    footer .info {
        text-align: center;
    }

    .preset-themes {
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
    }

    .theme-panel-content {
        padding: 15px;
    }
}
</style>
