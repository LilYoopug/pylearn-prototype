export type Slide =
  | {
      kind: "study";
      title: string;
      body: string;
      tip?: string;
      code: string;
      runnable?: boolean;
    }
  | {
      kind: "choice";
      prompt: string;
      code?: string;
      options: string[];
      answer: string;
      why: string;
    }
  | {
      kind: "cloze";
      prompt: string;
      code: string;
      options: string[];
      answer: string;
      why: string;
    }
  | {
      kind: "arrange";
      prompt: string;
      tokens: string[];
      answer: string[];
      why: string;
    }
  | {
      kind: "code";
      prompt: string;
      goal: string;
      starter: string;
      expectedOut: string;
      why: string;
    };
