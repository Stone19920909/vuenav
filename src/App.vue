<template>
  <div id="app">
    <div class="background">
    </div>
    <router-view/>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      resizeTimer: null
    }
  },
  methods: {
    _isMobile() {
      const userAgent = navigator.userAgent || navigator.vendor || window.opera
      const mobileRegex = /(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i
      const isMobileUA = mobileRegex.test(userAgent)
      const isSmallScreen = window.innerWidth <= 768
      return isMobileUA || isSmallScreen
    },
    locationRouter() {
      const currentPath = this.$route.path
      if (this._isMobile()) {
        if (currentPath !== '/h5') {
          this.$router.replace('/h5')
        }
      } else {
        if (currentPath !== '/' && currentPath !== '/info') {
          this.$router.replace('/')
        }
      }
    },
    handleResize() {
      if (this.resizeTimer) {
        clearTimeout(this.resizeTimer)
      }
      this.resizeTimer = setTimeout(() => {
        this.locationRouter()
      }, 200)
    }
  },
  mounted() {
    this.locationRouter()
    window.addEventListener('resize', this.handleResize)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize)
    if (this.resizeTimer) {
      clearTimeout(this.resizeTimer)
    }
  }
}
</script>

<style scoped>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: var(--text-primary);
  min-height: 100vh;
  box-sizing: border-box;
}

.background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
}

.baniframe {
  width: 100%;
  height: 100%;
}

#app::-webkit-scrollbar {
  width: 3px;
  height: 10px;
}

#app::-webkit-scrollbar-track,
#app::-webkit-scrollbar-track-piece {
  background: var(--scrollbar-track);
}

#app::-webkit-scrollbar-thumb {
  background: var(--scrollbar-thumb);
  border-radius: 4px;
}

#app::-webkit-scrollbar-corner {
  background: #82AFFF;
}

#app::-webkit-scrollbar-resizer {
  background: var(--selection-bg);
}

@media screen and (max-width: 1200px) {
  #app {
    padding: 0 10px;
  }
}

@media screen and (max-width: 992px) {
  #app {
    padding: 0 8px;
  }
}

@media screen and (max-width: 768px) {
  #app {
    padding: 0 5px;
  }
}

@media screen and (max-width: 576px) {
  #app {
    padding: 0 3px;
  }
}
</style>
