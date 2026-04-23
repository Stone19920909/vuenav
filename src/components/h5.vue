<template>
   <div class="h5Content"   id="top"  ref="viewBox" v-loading.fullscreen.lock="fullscreenLoading">
       <div class="logoLeft">
           <img src="./../../static/img/logo1.png" class="logoImg" alt="">
       </div>
       <div class="headerSeach" >
           <div class="search-wrapper">
               <el-input 
                   class="searchInput" 
                   v-model="search" 
                   :placeholder="$t('common.searchPlaceholder')"
                   @keyup.enter.native="bingSearch()"
                   @focus="showHistory = true"
                   @blur="hideHistoryWithDelay"
               >
                   <i slot="prefix" class="el-input__icon el-icon-search"></i>
               </el-input>
               <el-button class="searchBtn" @click="bingSearch">{{ $t('common.search') }}</el-button>
           </div>
           <div class="search-history-dropdown" v-show="showHistory && searchHistory.length > 0">
               <div class="history-header">
                   <span>{{ $t('common.searchHistory') }}</span>
                   <el-button type="text" size="mini" @click.stop="clearSearchHistory">
                       {{ $t('common.clearHistory') }}
                   </el-button>
               </div>
               <div class="history-list">
                   <div 
                       class="history-item" 
                       v-for="(item, index) in searchHistory" 
                       :key="index"
                       @mousedown.prevent="selectHistory(item)"
                   >
                       <i class="el-icon-time"></i>
                       <span>{{ item }}</span>
                   </div>
               </div>
           </div>
       </div>
       <div class="bannerBack">
           <img  :src="banner">
       </div>

       <div id="commonly" class="toolBack">
           <p><i class="el-icon-date" style="font-size: 20px;color: var(--primary-color);margin-top:5px;"></i>{{ $t('common.commonly') }}</p>
           <ul class="toolList">
               <li  v-for="(item,index) in toolArr.home" :key="index">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
           </ul>
       </div>
       <div  class="toolBack">
           <p><i class="el-icon-date" style="font-size: 20px;color: var(--primary-color);margin-top:5px;"></i>{{ $t('common.vue') }}</p>
           <ul class="toolList">
               <li  v-for="(item,index) in toolArr.vue" :key="index">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
           </ul>
       </div>
       <div  class="toolBack">
           <p><i class="el-icon-date" style="font-size: 20px;color: var(--primary-color);margin-top:5px;"></i>{{ $t('common.wechat') }}</p>
           <ul class="toolList">
               <li  v-for="(item,index) in toolArr.wechart" :key="index">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
           </ul>
       </div>
       <div  class="toolBack">
           <p><i class="el-icon-date" style="font-size: 20px;color: var(--primary-color);margin-top:5px;"></i>{{ $t('common.friendLink') }}</p>
           <ul class="toolList">
               <li  v-for="(item,index) in toolArr.link" :key="index">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
           </ul>
       </div>
       <div  class="toolBack">
           <p><i class="el-icon-date" style="font-size: 20px;color: var(--primary-color);margin-top:5px;"></i>{{ $t('common.entertainment') }}</p>
           <ul class="toolList">
               <li  v-for="(item,index) in toolArr.entertainment" :key="index">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
           </ul>
       </div>
       <div id="tool"   class="toolBack">
            <p><i class="el-icon-goods" style="font-size: 20px;color: var(--primary-color);margin-top:5px;"></i>{{ $t('common.tool') }}</p>
           <ul class="toolList">
               <li  v-for="(item,index) in toolArr.result" :key="index">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
           </ul>
       </div>
       <div id="product"  class="toolBack">
          <p><i class="el-icon-edit-outline" style="font-size: 20px;color: var(--primary-color);margin-top:5px;"></i>{{ $t('common.project') }}</p>
           <ul class="toolList">
               <li  v-for="(item,index) in toolArr.project" :key="index">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
               <li  v-for="(item,index2) in toolArr.xiaozi" :key="index2+30">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
               <li  v-for="(item,index3) in toolArr.pilipa" :key="index3+50">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
               <li  v-for="(item,index4) in toolArr.wechartProject" :key="index4+80">
                    <a :href="item.toolLink" target="_blank" :title="item.toolName">
                       {{item.toolName}}
                </a>
               </li>
           </ul>
       </div>
       <div id="chat"  class="toolBack">
           <p><i class="el-icon-message" style="font-size: 20px;color: var(--primary-color);margin-top:5px;"></i>{{ $t('common.chat') }}</p>
           <iframe :src="src"></iframe>
           <p class="copy">Copy©2019 dlq.CN Hou mian Do Shi Xia Bian De</p>
       </div>

       <div class="footer">
           <ul>
               <li data-index='0' :class="ins==0?'active':''" @click="active(0)"   v-if="ins!=0">
                   <a href="#commonly">
                        <i class="el-icon-date" style="font-size: 30px;color: var(--primary-color);margin-top:5px;"></i>
                        <a href="#commonly" >{{ $t('common.commonly') }}</a>
                   </a>
               </li>
               <li data-index='0' :class="ins==0?'active':''" @click="active()"  v-else-if="ins==0" >
                   <a href="#top">
                        <i class="el-icon-arrow-up"  style="font-size: 30px;color: var(--primary-color);margin-top:5px;"></i>
                        <a >{{ $t('common.backToTop') }}</a>
                   </a>
               </li>
               <li data-index='1' :class="ins==1?'active':''" @click="active(1)" v-if="ins!=1">
                   <a href="#tool">
                        <i class="el-icon-goods"  style="font-size: 30px;color: var(--primary-color);margin-top:5px;"></i>
                        <a href="#tool" >{{ $t('common.tool') }}</a> 
                   </a>
               </li>
               <li data-index='1' :class="ins==1?'active':''" @click="active()"   v-else-if="ins==1">
                   <a href="#top">
                        <i class="el-icon-arrow-up"   style="font-size: 30px;color: var(--primary-color);margin-top:5px;"></i>
                        <a>{{ $t('common.backToTop') }}</a>
                   </a>
               </li>
               <li data-index='2' :class="ins==2?'active':''" @click="active(2)"  v-if="ins!=2" >
                    <a href="#product" >
                        <i class="el-icon-edit-outline"   style="font-size: 30px;color: var(--primary-color);margin-top:5px;"></i>
                        <a href="#product">{{ $t('common.project') }}</a>
                    </a>
               </li>
               <li data-index='2' :class="ins==2?'active':''" @click="active()"  v-else-if="ins==2" >
                    <a href="#top">
                        <i class="el-icon-arrow-up"   style="font-size: 30px;color: var(--primary-color);margin-top:5px;"></i>
                        <a>{{ $t('common.backToTop') }}</a>
                    </a>
               </li>

               <li data-index='3' :class="ins==3?'active':''" @click="active(3)"  v-if="ins!=3"  >
                   <a href="#chat">
                        <i class="el-icon-message"    style="font-size: 30px;color: var(--primary-color);margin-top:5px;"></i>
                        <a href="#chat" >{{ $t('common.chat') }}</a>
                    </a>
               </li>
               <li :class="ins==3?'active':''" @click="active()"  v-else-if="ins==3" >
                    <a href="#top">
                        <i class="el-icon-arrow-up"    style="font-size: 30px;color: var(--primary-color);margin-top:5px;"></i>
                        <a>{{ $t('common.backToTop') }}</a>
                    </a>
               </li>
           </ul>
       </div>
        
   </div>
</template>

<script>
export default {
  name: 'App',
	data() {
		return{
            fullscreenLoading:false,
            ins:null,
            toolArr:[],
             scroll: '',
             src: 'http://wogeshi.lidongliang4444.cn/04tulingRobot/',
            bannerArr:[
                'http://5b0988e595225.cdn.sohucs.com/images/20180720/8bca9fad003a49f997dcdbcfdcba1f5b.gif',
                'http://5b0988e595225.cdn.sohucs.com/images/20180720/8bca9fad003a49f997dcdbcfdcba1f5b.gif',
                'http://pic80.nipic.com/file/20151014/21854933_174850826943_2.jpg',
                'http://pic34.nipic.com/20131105/14591546_145629603118_2.jpg'
            ],
            banner:'http://pic.qqtn.com/up/2015-8/2015081016243210505.png',
            search:'',
            searchHistory: [],
            showHistory: false,
            hideTimer: null
		}
	},
	methods: {
        initSearchHistory() {
            const savedHistory = localStorage.getItem('searchHistory')
            if (savedHistory) {
                this.searchHistory = JSON.parse(savedHistory)
            }
        },
        saveSearchHistory(keyword) {
            if (!keyword || keyword.trim() === '') return
            const trimmedKeyword = keyword.trim()
            const index = this.searchHistory.indexOf(trimmedKeyword)
            if (index > -1) {
                this.searchHistory.splice(index, 1)
            }
            this.searchHistory.unshift(trimmedKeyword)
            if (this.searchHistory.length > 10) {
                this.searchHistory.pop()
            }
            localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory))
        },
        selectHistory(keyword) {
            this.search = keyword
            this.showHistory = false
            this.bingSearch()
        },
        clearSearchHistory() {
            this.searchHistory = []
            localStorage.removeItem('searchHistory')
        },
        hideHistoryWithDelay() {
            this.hideTimer = setTimeout(() => {
                this.showHistory = false
            }, 200)
        },
        active (num) {
            this.ins=num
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
        },
        bingSearch(){
            if (this.search && this.search.trim()) {
                this.saveSearchHistory(this.search)
                window.location.href='https://cn.bing.com/search?q='+encodeURIComponent(this.search)
            }
        },
        getToolJson () {
            this.$http.get('static/tool.json',{
            }).then(function(result) {
                this.fullscreenLoading = false;
                this.toolArr=result.data
            }.bind(this))
        },
      handleScroll () {
        var scrollTop = document.body.scrollTop;
        if(scrollTop<117){
            this.ins=null
        }else if (scrollTop >= 117&&scrollTop<929) {
           this.ins=0
        }else if(scrollTop>=929&&scrollTop<1233){
            this.ins=1
        }else if(scrollTop>=1233&&scrollTop<1538){
            this.ins=2
        }else if(scrollTop>=1538){
            this.ins=3
        }
    }

	},
    created() {
        this.initSearchHistory()
    },
 mounted() {
     this.fullscreenLoading = true;
     window.addEventListener('scroll', this.handleScroll, true)
      this.locationRouter()
      this.getToolJson()
	  var that = this;
    window.onresize = function temp() {
			 that.locationRouter()
	};
  }
}

</script>
<style>
ul{
    list-style: none;
    padding: 0;
    margin: 0;
}
a,a:hover,a:active,a:visited,a:link,a:focus{
    -webkit-tap-highlight-color:rgba(0,0,0,0);
    -webkit-tap-highlight-color: transparent;
    outline:none;
    background: none;
    text-decoration: none;
}
html{
     width: 100%;
    height: 100%;
}
body{
    width: 100%;
    height: 100%;
    margin: 0;
    background-image: var(--bg-image);
    background-color: var(--bg-color);
}
.baniframe{
  width: 100%;
  height: 100%;
}

.h5Content{
    margin-top: -85px;;
    padding: 2.7%;
    padding-bottom: 75px;
}
.logoLeft{
    text-align: left;
}
.logoImg{
width: 136px;
margin-bottom: 10px;
}
.headerSeach{
    width: 100%;
    margin: 0;
    display: flex;
    flex-direction: column;
    position: relative;
}
.search-wrapper {
    width: 100%;
    display: flex;
}
.searchInput{
    width: 80%;
    margin: 0;
    border: none;
    border-radius: 0;
}
.searchInput input{
    border: 1px solid var(--input-border);
    border-radius: 0;
    outline: none;
    background: var(--input-bg);
    color: var(--text-color);
}
.searchInput input:hover{
    border: 1px solid var(--input-border);
    border-radius: 0;
    outline: none;
}
.searchInput input:focus {
    border-color: var(--primary-color);
}
.headerSeach .searchBtn,.headerSeach .searchBtn:focus{
    width: 20%;
    margin: 0;
    text-align: center;
    border:none;
    background: var(--primary-color);
    color: #fff;
    border-radius: 0;
    padding: 0;
}
.search-history-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    width: 80%;
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    border-top: none;
    z-index: 1000;
    max-height: 300px;
    overflow-y: auto;
    box-shadow: 0 4px 12px var(--shadow-color);
}
.history-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
    font-size: 13px;
    color: var(--text-secondary);
}
.history-list {
    padding: 4px 0;
}
.history-item {
    display: flex;
    align-items: center;
    padding: 8px 12px;
    cursor: pointer;
    transition: background-color 0.2s;
}
.history-item:hover {
    background: var(--bg-color);
}
.history-item i {
    margin-right: 8px;
    color: var(--text-secondary);
    font-size: 14px;
}
.history-item span {
    color: var(--text-color);
    font-size: 14px;
}
.bannerBack{
    width: 100%;
    margin-top: 10px;
}
.bannerBack img{
    width: 100%;
    height: 150px;
}
.footer{
    width: 94.6%;
    margin-left: 2.7%;
    position: fixed;
    bottom: 0;
    left: 0;
}
.footer ul{
    list-style: none;
    display: flex;
    padding: 0;
    margin: 0;
    background: var(--card-bg);

}
.footer ul li{
    width: 25%;
    height: 65px;
    text-align: center;
}
.footer ul li.active{
    color: var(--primary-color);
}
.footer ul li.active a{
    color: var(--text-color);
}
.footer ul li i{
    display: inline-block;
    width: 100%;
    height: 35px;
}
.footer ul li a{
text-decoration: none;
color: var(--text-light);
}
.toolBack{
    background: var(--card-bg);
    text-align: left;
    padding:0 13px;
    margin-top: 15px;
    border: 1px solid var(--card-border);
    box-shadow: 5px 5px  10px 0 var(--shadow-color);
    border-radius: 5px;
}
.toolBack p{
    padding: 0;
    margin: 0;
    border-bottom: 1px dashed var(--border-light);
    color: var(--text-color);
}
.toolBack p i{
  margin-right: 13px;
  padding: 5px 0;
}
.toolList{
    text-align: left;
    background: var(--card-bg);
}
.toolList li{
    display: inline-block;
    width: 24.5%;
    height: 42px;
    line-height: 42px;
    text-align: center;
}
.toolList li a{
    color: var(--text-light);
}
iframe{
    width: 100%;
    height: 753px;
    border: none;
    }
   #chat .copy{
        font-size: 14px;
        text-align: center;
        border: none;
        margin-bottom: 35px;
        color: var(--text-secondary);
}
</style>
