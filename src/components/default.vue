<template>
    <el-row >
        <el-col class="colRela" :xs="20" :sm="20" :md="17" :lg="14" :xl="14"  :offset='1'>
            <img src="./../../static/img/logo1.png" class="logo" alt="">
                <el-tabs type="border-card" v-model="tactiveName">
                    <el-tab-pane>
                         <span slot="label"><i class="el-icon-menu"></i> {{ $t('common.home') }}</span>
                       <Home></Home>
                    </el-tab-pane>
                    <el-tab-pane>
                        <span slot="label"><i class="el-icon-date"></i> {{ $t('common.tool') }}</span>
                        <Tool></Tool>  
                    </el-tab-pane>
                    <el-tab-pane>
                         <span slot="label"><i class="el-icon-tickets"></i> {{ $t('common.project') }}</span>
                        <Project></Project>
                    </el-tab-pane>
                    <el-tab-pane>
                         <span slot="label"><i class="el-icon-tickets"></i> {{ $t('common.robot') }}</span>
                        <Robot></Robot>
                    </el-tab-pane>
                </el-tabs>
        </el-col>
        <el-col  :xs="20" :sm="8" :md="4" :lg="4" :xl="4" class="rightInfo">
            <el-card class="box-card">
                <div slot="header" class="clearfix">
                    <span>{{ $t('common.qqGroup') }}：564029328</span>
                </div>
                <div class="text item infoPage">
                    <a  target="_blank" href="http://qm.qq.com/cgi-bin/qm/qr?k=_L5dAL0F86CYxC12Vsu0J8_wodMLOP8x">
                        <img data-v-61f05754="" border="0" src="http://pub.idqqimg.com/wpa/images/group.png" alt="QQ群" title="QQ群">
                    </a>
                </div>
                </el-card>
            <el-card class="box-card group">
                <div slot="header" class="clearfix">
                    <span>{{ $t('common.wechatOfficial') }}</span>
                </div>
                <div class="text item infoPage">
                      <img src="./../../static/img/wechart.jpg" class="wechart" alt="公众号: 学前端呢" title="公众号: 学前端呢">
                      <p class="wechatDetals">{{ $t('common.scanToFollow') }}</p>
                </div>
                </el-card>
            <el-card class="box-card advertisement">
                 <img src="./../../static/img/Advertisement.gif" class="adImg" alt="邮箱联系:dailiqiang_6@163.com" title="邮箱联系:dailiqiang_6@163.com">
                </el-card>
               <img src="./../../static/img/top.png"  class="back-top small" @click="backTop()" v-show="backTopShow" :alt="$t('common.backToTop')" :title="$t('common.backToTop')">
        </el-col>
        <el-col  :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="rightInfo">
           <footer class="bg-color">
                <div class="info">
                    <div >
                    {{ $t('common.navigation') }}
                    </div> 
                    <div>
                    {{ $t('common.navDesc') }}
                    </div> 
                    <div class="mHide">{{ $t('common.followOfficial') }} </div>
                    <div class="mHide">
                    <a>DeLyQiang</a>　　　{{ $t('common.copyright') }}
                    </div>
                    <div class="mHide">
                        <a href="mailto:dailiqiang_6@163.com">
                    {{ $t('common.contactEmail') }}
                        </a>
                    </div>
                </div> 
                <div class="info">
                    <div>
                        {{ $t('common.wechatOfficial') }}
                    </div>
                    <div>
                         <img src="./../../static/img/wechart.jpg" class="wechart" :alt="$t('common.scanToFollow')" :title="$t('common.scanToFollow')">
                    </div> 
                </div>
                </footer>
        </el-col>
    </el-row>
</template>

<script>
import Info from './info'
import Tool from './tool'
import Home from './home'
import Project from './project'
import Robot from './robot'
export default {
   components: { Info,Tool ,Home,Project,Robot},
  data () {
    return {
     tactiveName:'',
     backTopShow:false
    }
  },
   mounted() {
      window.addEventListener('scroll', this.handleScroll)
    },
   methods: {
      infoPage(){
          this.tactiveName= 'second'
      },
      backTop() {
        let back = setInterval(() => {
          if(document.body.scrollTop||document.documentElement.scrollTop){
            document.body.scrollTop-=100;
            document.documentElement.scrollTop-=100;
          }else {
            clearInterval(back)
          }
        });
      },
      handleScroll(){
        if (document.documentElement.scrollTop + document.body.scrollTop > 100) {
          this.backTopShow=true;
        }
        else {
          this.backTopShow=false;
        }
      },
　　_isMobile() {
			let flag = navigator.userAgent.match(/(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i)
			return flag;
		},
		locationRouter(){
            if (this._isMobile()) {
                this.$router.replace('/h5');
            } else {
                this.$router.replace('/');
            }
		}
    },
    mounted() {
	  this.locationRouter()
	    var that = this;
        window.onresize = function temp() {
        that.locationRouter()
	};
  }
}

</script>

<style>
.background{
    position: absolute;
    display: block;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    z-index: -1;
}
.el-tabs__nav-scroll {
    overflow: hidden;
    background-color: var(--tab-bg) !important;
}
.el-tabs--border-card>.el-tabs__header .el-tabs__item.is-active {
    color: var(--tab-active-text) !important;
      font-weight: bold;
}
.el-tabs--border-card>.el-tabs__header .el-tabs__item {
    color: var(--tab-text) !important;
}
.el-tabs--border-card>.el-tabs__header .el-tabs__item:not(.is-disabled):hover {
    color: var(--tab-text) !important;
}
.el-tabs--border-card>.el-tabs__header .el-tabs__item.is-active:hover {
    color: var(--tab-active-text) !important;
}
.el-card__header {
    padding: 9px 20px;
    border-bottom: 1px solid var(--border-light);
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    background: var(--tab-bg);
    color: var(--tab-text);
    font-size: 14px;
}
.el-card__body{
    color: var(--primary-color);
    font-size: 14px;
    padding: 9px 20px;
    background: var(--card-bg);
}
.el-card {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
}
.rightInfo{
    margin-left: 15px;
}
.el-row{
    display: flex;
        flex-direction: row;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    width: 100%;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
}
.infoPage{
    cursor: pointer;
}
.colRela{
    position: relative;
    margin-bottom: 145px;
}
.logo{
    position: absolute;
    top: -66px;
    left: 13px;
    width: 136px;
    -webkit-transition: all 1.6s;
    transition: all 1.6s;
    -webkit-transition: all 1.6s cubic-bezier(0.17, 0.67, 0.62, 1.22);
    -moz-transition: all 1.6s cubic-bezier(0.17, 0.67, 0.62, 1.22);
    -o-transition: all 1.6s cubic-bezier(0.17, 0.67, 0.62, 1.22);
    -ms-transition: all 1.6s cubic-bezier(0.17, 0.67, 0.62, 1.22);
}


.logo:hover {
    -webkit-transform: rotate(360deg);
    -moz-transform: rotate(360deg);
    -ms-transform: rotate(360deg);
    transform: rotate(360deg);
    -ms-transform: rotate(360deg);
    -webkit-transform: rotate(360deg);
}
.group{
    margin-top: 20px;
}
.wechart{
    width: 60%;
}
.wechatDetals{
    margin: 0;
    color: var(--text-secondary);
}
.advertisement{
    margin-top: 20px;
    cursor: pointer;
}
.advertisement .el-card__body{
    padding: 0;
}
.adImg{
   width: 100%;
}
.back-top {
    position: fixed;
    right: 15%;
    bottom: 150px;
    width: 85px;
    opacity: .5;
    cursor: pointer;
  }
  footer {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 120px;
  color: var(--footer-text);
  padding-top: 10px;
  -webkit-box-sizing: border-box;
          box-sizing: border-box;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
      -ms-flex-direction: row;
          flex-direction: row;
  -webkit-box-pack: center;
      -ms-flex-pack: center;
          justify-content: center;  
  -ms-flex-wrap: wrap;  
      flex-wrap: wrap;
}
footer a {
  color: var(--footer-text);
}
footer .info {
  width: 35%;
  text-align:left;
  font-size: 12px;
  line-height:20px;
}
footer .infoLink{
  width: 300px;
  text-align:left;
  font-size: 12px;
  line-height:20px;
}
.bg-color {
  background-color: var(--footer-bg);
}
.info .wechart{
    width: 80px;
}
.el-tabs--border-card {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
}
.el-tabs__content {
    background: var(--card-bg);
}
@media screen and (max-width:992px) {
  .colRela {
        margin-bottom: 15px;
    }
    .rightInfo {
        margin-bottom: 70px;
    }
    .mHide{
        display: none;
    }
}
</style>
