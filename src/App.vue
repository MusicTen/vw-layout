<template>
  <div id="app" @error.capture="showDimensions">
    <banner />
    <grid />
    <block />
    <list />
  </div>
</template>

<script>
import Banner from '@/components/Banner';
import Grid from '@/components/Grid';
import Block from '@/components/Block';
import List from '@/components/List';

export default {
  name: 'App',
  components: {
    Banner,
    Grid,
    Block,
    List
  },
  methods: {
    // 图片不可用时仍按设计稿的尺寸展示布局，避免列表塌陷。
    showDimensions({ target }) {
      if (target.tagName !== 'IMG' || target.src.startsWith('data:')) return;
      const box = target.closest('[aspect-ratio]');
      const [width, height] = box
        ? box.getAttribute('aspect-ratio').split('/').map(Number)
        : [Number(target.getAttribute('width')), Number(target.getAttribute('height'))];
      if (!(width > 0 && height > 0)) return;
      const label = width + ' × ' + height;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">
        <rect width="100%" height="100%" fill="#e6eff4" stroke="#fff" stroke-width="2"/>
        <text x="50%" y="50%" dy=".35em" text-anchor="middle" font-size="28"
          font-family="sans-serif" fill="#345069">${label}</text>
      </svg>`;
      target.alt = '图片未加载，布局尺寸 ' + label;
      target.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }
  }
};
</script>

<style>
html {
  margin: 0;
  padding: 0;
  height: 100vh;
  box-sizing: border-box;
}
body {
  margin: 0;
  padding: 0;
  min-height: 100vh;
  background-color: #f4f4f4;
}
* {
  box-sizing: inherit;

  &:before,
  &:after {
    box-sizing: inherit;
  }
}
img {
  width: 100%;
  height: auto;
  vertical-align: top;
  content: normal !important;
}
#metrics {
  padding: 16px;
  background: white;
  color: #444;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
#metrics p {
  white-space: pre-line;
}
#metrics summary {
  cursor: pointer;
}
  [aspectratio] {
	  position: relative;
  }
  [aspectratio]::before {
	  content: '';
	  display: block;
	  width: 1px;
	  margin-left: -1px;
	  height: 0;
  }

  [aspectratio-content] {
	  position: absolute;
	  top: 0;
	  left: 0;
	  right: 0;
	  bottom: 0;
	  width: 100%;
	  height: 100%;
  }
  [flexContainer] {
    display: flex;
    width: 750px;
  }
  .block {
    margin-top: 15px;
  }
  ul,li {
    list-style: none outside none;
    margin: 0;
    padding: 0;
  }
  figure {
    display: block;
    margin: 0;
  }
</style>
