<template>
  <article id="page-explanation" itemscope itemtype="http://schema.org/Article">
    <meta itemprop="image" :content="image" />
    <!-- <v-img v-if="image" :src="image" style="max-height: 300px" /> -->

    <h1 style="font-size: 26px" itemprop="headline">{{ title }}</h1>

    <div v-if="tags.length" class="ui-post-meta ui-post-tag" itemprop="keywords">
      <v-icon small>mdi-tag-outline</v-icon>
      <router-link
        v-for="tag in tags"
        :key="tag"
        style="margin: 0 7px"
        :to="'/tags/' + tag"
      >
        {{ tag }}
      </router-link>
    </div>

    <div v-if="markdown" itemprop="articleBody" style="text-align: justify" v-html="markdown" />
    <div v-else-if="post" itemprop="articleBody" style="margin: 16px 0; color: grey">
      <p v-if="post.description">{{ post.description }}</p>
      <p v-if="post.audience">Audiencia: {{ post.audience }}</p>
      <p>
        Este contenido aún no está archivado en local.
        <a v-if="id" :href="'https://reddit.com/' + id" target="_blank" rel="noopener">
          Ver publicación original en Reddit
        </a>
      </p>
    </div>

    <div style="overflow: hidden">
      <Share style="float: right" />
    </div>

    <div v-if="'tag' != group && id">
      <v-divider />

      <div style="margin: 5px">
        <a
          class="primary--text"
          style="text-decoration: underline"
          :href="'https://reddit.com/' + id"
          target="_blank"
          rel="noopener"
        >
          Responder en Reddit
        </a>
      </div>

      <div v-for="(comment, i) in redditComments" :key="i" class="comment">
        <Comment :comment="comment.data" />
      </div>
    </div>
  </article>
</template>

<script lang="ts">
import { MetaInfo } from "vue-meta";
import MarkdownIt from "markdown-it";
import Vue from "@/libraries/vue";

import Share from "@/components/Share.vue";
import Comment from "@/components/Comment.vue";

import postsStore from "@/store/posts";
import redditArchive from "@/data/reddit-archive.json";

interface ArchivedPost {
  title: string;
  selftext: string;
  created_utc: number;
  permalink: string;
  comments: any[];
}

function getArchivedPost(id: string): ArchivedPost | null {
  if (!id) return null;
  const archive = redditArchive as Record<string, ArchivedPost>;
  return archive[id] || null;
}

export default Vue.extend({
  name: "Index",
  components: {
    Share,
    Comment,
  },
  computed: {
    group(): string {
      return this.$route.params.group;
    },
    posts(): any[] {
      const group = this.group;
      return postsStore.posts[group];
    },
    id(): string {
      return this.$route.params.id;
    },
    post(): any | undefined {
      const posts = this.posts;
      const id = this.id;
      return posts && posts.find((e) => e.id == id);
    },
    archivedPost(): ArchivedPost | null {
      return getArchivedPost(this.id);
    },
    redditComments(): any[] {
      const archived = this.archivedPost;
      return (archived && archived.comments) || [];
    },
    image(): string {
      const post = this.post;
      return (post && post.image) || "";
    },
    tags(): string[] {
      const post = this.post;
      return (post && post.tags) || [];
    },
    title(): string {
      const post = this.post;
      const archived = this.archivedPost;

      if (archived && archived.title) return archived.title;
      return (post && post.name) || "";
    },
    markdown(): string {
      const archived = this.archivedPost;
      if (!archived || !archived.selftext) return "";

      let selftext = archived.selftext;
      selftext = selftext.replace(/&amp;#x200B;/g, "");

      selftext = selftext.replace(
        /(!?)\[([^\]]*)\]\(((?:https?:\/\/|\/)[^\s)]+\.(?:jpg|jpeg|png|webp|svg)[^\s)]*)\)/gim,
        "![$2]($3)"
      );

      const replacePattern = /(^| )([a-zA-Z0-9\:\/\.\-\_]+\.(?:jpg|jpeg|png|webp|svg)(?:\?[^\s)]*)?)( |$)/gim;
      selftext = selftext.replace(replacePattern, "$1![]($2)$3");

      const md = new MarkdownIt();
      return md.render(selftext);
    },
    link(): string {
      const group = this.group;
      const post = this.post;
      if (!post || !group) return "";
      return postsStore.postLink(post, group);
    },
  },
  head(): MetaInfo {
    const title = this.title;
    const tags = this.tags;
    const image = this.image;
    const link = this.link;

    return {
      title,
      link: [
        {
          rel: "canonical",
          href: "https://farsantes.github.io/blog" + link,
        },
      ],
      meta: [
        {
          hid: "keywords",
          name: "keywords",
          content: tags.join(","),
        },
        {
          hid: "og:title",
          property: "og:title",
          content: title,
        },
        {
          hid: "og:image",
          property: "og:image",
          content: image,
        },
      ],
    };
  },
});
</script>

<style>
#page-explanation .comment p {
  margin-bottom: 0 !important;
}
</style>