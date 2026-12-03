import type { ChatContext, ChatProvider } from './ChatProvider';
import { designAdvice } from './persona';
import { BACKGROUNDS, GRAPHICS, TEXTS } from '../design/catalog';

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export class ScriptedChat implements ChatProvider {
  readonly id = 'scripted';
  readonly label = 'Offline persona';

  greet(): string {
    return 'Scoop here. Print desk is a mess, the deadline is fictional, and this shirt needs a story. Ask me for design advice.';
  }

  async reply(input: string, ctx: ChatContext): Promise<string> {
    const q = input.toLowerCase();
    await wait(350 + Math.random() * 450);
    if (/\b(hi|hello|hey|yo|morning|evening)\b/.test(q)) {
      return 'Hey. You are talking to a man who files copy from the back of a moving convertible. What is the assignment?';
    }
    if (/(advice|design|think|opinion|look|better|improve|help)/.test(q)) {
      return designAdvice(ctx.picks);
    }
    if (/(headline|slogan|text|type|font|letter)/.test(q)) {
      return `Right now the shirt shouts "${TEXTS[ctx.picks.text].copy}". Swap it in the TEXT slot — big, bold, all caps. Whispered type never sold a paper.`;
    }
    if (/(background|halftone|dots|grain|paper)/.test(q)) {
      const bg = BACKGROUNDS[ctx.picks.background];
      return bg.tone === 'dark'
        ? `You are on ${bg.label.toLowerCase()} — heavy, theatrical, front-page energy. Mind the contrast on the graphic.`
        : `You are on ${bg.label.toLowerCase()}. It keeps the headline readable, and the guardrails will holler if it gets noisy.`;
    }
    if (/(graphic|icon|logo|symbol|image|target|book|bolt)/.test(q)) {
      const graphic = GRAPHICS[ctx.picks.graphic];
      return `The ${graphic.label.toLowerCase()} is your spot-color accent. Small, loud, done. If it starts wrestling the headline, the rule table swaps it for something calmer.`;
    }
    if (/(random|surprise|shuffle|dice)/.test(q)) {
      return 'Hit Randomise and let the typewriter editorialise. It has better instincts than half my editors.';
    }
    if (/(order|buy|price|checkout|size|payment)/.test(q)) {
      return 'Hit Order, pick a size from S to XL, grab the print PNG and the order JSON. No money changes hands in this lab — all copy, no commerce.';
    }
    if (/(who|about you|persona|name|scoop)/.test(q)) {
      return 'Name is Scoop. Gonzo stringer by trade: part reporter, part rumour, all deadline. I dress loud and fact-check rarely.';
    }
    if (/(secret|hidden|easter|egg)/.test(q)) {
      return 'Hidden things? Tickle the belly. Tap like a telegraph. Hold on and do not let go. Then swipe like you are fleeing a press gang.';
    }
    return `${designAdvice(ctx.picks)} Say "advice" any time you want the trade-craft.`;
  }
}
