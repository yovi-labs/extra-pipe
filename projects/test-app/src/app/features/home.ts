import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteSeo } from '../shared/site-seo';
import { CodeBlock } from '../shared/code-block';
import { CATEGORIES, PIPE_DOCS } from '../data/pipe-catalog';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CodeBlock],
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="home" aria-labelledby="home-title">
    <app-code-block
      class="install-command"
      code="npm install extra-pipe"
      label="Install"
      [compact]="true"
    />
    <div class="landing-hero">
      <div class="hero-copy">
        <h1 id="home-title">
          The Angular Toolkit for <span class="hero-highlight">Everyday Interfaces</span>
        </h1>
        <p class="hero-description">Less formatting code. More thoughtful interfaces.</p>
        <div class="hero-actions">
          <a class="button primary" routerLink="/pipes">
            Explore pipes
            <svg
              aria-hidden="true"
              focusable="false"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </a>
          <a class="button secondary" routerLink="/pipes/compactNumber">
            <svg
              aria-hidden="true"
              focusable="false"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" />
            </svg>
            Try an example
          </a>
          <a class="button ghost source-link" href="https://github.com/yovi-labs/extra-pipe">
            View on GitHub
            <svg
              aria-hidden="true"
              focusable="false"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M14 3h7v7m0-7L10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"
              />
            </svg>
          </a>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="glow"></div>
        <svg viewBox="0 0 420 360" fill="none" focusable="false">
          <defs>
            <linearGradient
              id="hp-flow"
              x1="0"
              y1="0"
              x2="420"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#FFC46B" />
              <stop offset=".5" stop-color="#FF5FA2" />
              <stop offset="1" stop-color="#8B5CFF" />
            </linearGradient>
          </defs>
          <path
            class="flow"
            d="M70 90h110a24 24 0 0 1 24 24v32a24 24 0 0 0 24 24h92M70 270h110a24 24 0 0 0 24-24v-32"
            stroke="url(#hp-flow)"
            stroke-width="3"
            stroke-linecap="round"
            stroke-dasharray="2 9"
          />
        </svg>
        <div class="tile tile-in">
          <span>{{ '{{ 1250000 }}' }}</span><small>raw value</small>
        </div>
        <div class="tile tile-pipe"><span>| compactNumber</span><small>pure pipe</small></div>
        <div class="tile tile-out"><strong>1.3M</strong><small>for your users</small></div>
        <div class="tile tile-date"><span>2 days ago</span><small>relativeTime</small></div>
      </div>
    </div>
    <dl class="stats">
      <div>
        <dt>Standalone pipes</dt>
        <dd class="gradient-text">{{ countLabel }}</dd>
      </div>
      <div>
        <dt>Domains</dt>
        <dd class="gradient-text">{{ domains }}</dd>
      </div>
      <div>
        <dt>Free and open source</dt>
        <dd class="gradient-text">MIT</dd>
      </div>
      <div>
        <dt>Runtime dependencies</dt>
        <dd class="gradient-text">0</dd>
      </div>
    </dl>
    <div class="feature-row">
      <article>
        <h2>Standalone</h2>
        <p>Import the pipe you need. No extra module, no setup ceremony.</p>
        <a routerLink="/pipes">Browse pipes</a>
      </article>
      <article>
        <h2>Locale-aware</h2>
        <p>Format numbers, dates and text for the people using your app.</p>
        <a routerLink="/pipes/compactNumber">Explore formatting</a>
      </article>
      <article>
        <h2>Predictable</h2>
        <p>Pure transformations, immutable collections, and explicit contracts.</p>
        <a routerLink="/pipes/groupBy">Explore collections</a>
      </article>
    </div>
    <div class="steps">
      <h2>From install to interface in four steps</h2>
      <ol>
        <li>
          <span class="num gradient-text">01</span>
          <h3>Install</h3>
          <p>One package, no peer setup beyond Angular.</p>
        </li>
        <li>
          <span class="num gradient-text">02</span>
          <h3>Import</h3>
          <p>Add only the pipe to your component imports.</p>
        </li>
        <li>
          <span class="num gradient-text">03</span>
          <h3>Pipe</h3>
          <p>Use it in a template, with the contract in plain sight.</p>
        </li>
        <li>
          <span class="num gradient-text">04</span>
          <h3>Ship</h3>
          <p>Pure pipes stay fast and easy to test.</p>
        </li>
      </ol>
    </div>
    <div class="cta">
      <h2>Start with the <span class="gradient-text">catalogue</span></h2>
      <p>Every pipe has a runnable example, its contract and copy-ready code.</p>
      <a class="button primary" routerLink="/pipes">Browse all pipes</a>
      <p class="support">
        Free and open source. <a href="https://ko-fi.com/yovilabs">Support Yovi Labs on Ko-fi</a>
      </p>
    </div>
  </section>`,
})
export class Home {
  protected readonly countLabel = `${Math.floor(PIPE_DOCS.length / 100) * 100}+`;
  protected readonly domains = CATEGORIES.length;
  constructor() {
    inject(SiteSeo).update(
      'Extra Pipe — Standalone Angular toolbox',
      'Standalone Angular pipes for locale-aware formatting, Unicode text and immutable collections.',
      '/',
    );
  }
}
