import type {ReasoningEffort} from "./app-server";
import type {Model} from "./app-server/v2";

/**
 * ACP Model ID, combining the base model ID and its reasoning effort level.
 * @example
 * const id = ModelId.fromString("gpt-5.2[high]");
 */
export class ModelId<E extends ReasoningEffort | null = ReasoningEffort | null> {
    private constructor(
        public readonly model: string,
        public readonly effort: E
    ) {}

    static fromComponents(model: Model, effort: ReasoningEffort): ModelId {
        return new ModelId(model.id, effort);
    }

    static create<E extends ReasoningEffort | null>(modelId: string, effort: E): ModelId<E> {
        return new ModelId(modelId, effort);
    }

    static fromString(modelId: string): ModelId {
        const bracketMatch = modelId.match(/^(?<model>[^\[]+?)(?:\[(?<effort>[^\]]+)\])?$/);
        const model = bracketMatch?.groups?.["model"];
        const effort = bracketMatch?.groups?.["effort"];

        if (!model) {
            throw new Error(`Invalid modelId format: ${modelId}`);
        }
        return new ModelId(model, effort ?? null);
    }

    toString(): string {
        return this.effort === null ? this.model : `${this.model}[${this.effort}]`;
    }
}
