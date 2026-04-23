<template>
  <div id="app">
    <div class="settings-bar">
      <el-tooltip :content="$t('common.theme')" placement="bottom">
        <button class="settings-btn theme-btn" @click="toggleTheme">
          <i v-if="isDark" class="el-icon-sunny"></i>
          <i v-else class="el-icon-moon"></i>
        </button>
      </el-tooltip>
      <el-tooltip :content="$t('common.language')" placement="bottom">
        <el-dropdown @command="changeLanguage">
          <button class="settings-btn lang-btn">
            <i class="el-icon-coin"></i>
          </button>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item command="zh" :disabled="$i18n.locale === 'zh'">
              {{ $t('common.chinese') }}
            </el-dropdown-item>
            <el-dropdown-item command="en" :disabled="$i18n.locale === 'en'">
              {{ $t('common.english') }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </el-tooltip>
    </div>
    <div class="background">
    </div>
    <router-view/>
  </div>
</template>

<script>
export default {
  name: 'App',
	data() {
		return{
      isDark: false
		}
	},
  watch: {

        },
	methods: {
    initTheme() {
      const savedTheme = localStorage.getItem('theme')
      if (savedTheme === 'dark') {
        this.isDark = true
        document.documentElement.setAttribute('data-theme', 'dark')
      } else {
        this.isDark = false
        document.documentElement.setAttribute('data-theme', 'light')
      }
    },
    toggleTheme() {
      this.isDark = !this.isDark
      if (this.isDark) {
        document.documentElement.setAttribute('data-theme', 'dark')
        localStorage.setItem('theme', 'dark')
      } else {
        document.documentElement.setAttribute('data-theme', 'light')
        localStorage.setItem('theme', 'light')
      }
    },
    changeLanguage(lang) {
      this.$i18n.locale = lang
      localStorage.setItem('language', lang)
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
  created() {
    this.initTheme()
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
@import './assets/styles/theme.css';
</style>

<style scoped>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: var(--text-color);
  margin-top:85px;
}

.settings-bar {
  position: fixed;
  top: 10px;
  right: 20px;
  z-index: 9999;
  display: flex;
  gap: 10px;
}

.settings-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  transition: all 0.3s ease;
  background: var(--card-bg);
  color: var(--primary-color);
  box-shadow: 0 2px 8px var(--shadow-color);
}

.settings-btn:hover {
  transform: scale(1.1);
  background: var(--primary-color);
  color: #fff;
}

.theme-btn i,
.lang-btn i {
  font-size: 20px;
}

.baniframe{
  width: 100%;
  height: 100%;
}

#app::-webkit-scrollbar{
			width:3px;
			height:10px;
	}
#app::-webkit-scrollbar-track{
			background: var(--scrollbar-track);
	}
#app::-webkit-scrollbar-track-piece{
			background: var(--scrollbar-track);
	}
#app::-webkit-scrollbar-thumb{
		background: var(--scrollbar-thumb);
		border-radius:4px;
	}
#app::-webkit-scrollbar-corner {
		background:#82AFFF; 
	}
#app::-webkit-scrollbar-resizer  {
		background:#FF0BEE;
	}
</style>
