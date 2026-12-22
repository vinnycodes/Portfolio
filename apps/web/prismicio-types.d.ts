import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

/**
 * Item in *Book → Lessons*
 */
export interface BookDocumentDataLessonsItem {
	/**
	 * Lesson field in *Book → Lessons*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: book.lessons[].lesson
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lesson: prismic.KeyTextField;
}

/**
 * Content for Book documents
 */
interface BookDocumentData {
	/**
	 * Title field in *Book*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: book.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Author field in *Book*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: book.author
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	author: prismic.KeyTextField;
	
	/**
	 * Where to read more field in *Book*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: book.link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * What it is about field in *Book*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: book.note
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	note: prismic.KeyTextField;
	
	/**
	 * Why I picked it up field in *Book*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: book.why
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	why: prismic.KeyTextField;
	
	/**
	 * Lessons field in *Book*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: book.lessons[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	lessons: prismic.GroupField<Simplify<BookDocumentDataLessonsItem>>;
	
	/**
	 * How I am applying it field in *Book*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: book.applying
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	applying: prismic.KeyTextField;
}

/**
 * Book document from Prismic
 *
 * - **API ID**: `book`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type BookDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<BookDocumentData>, "book", Lang>;

/**
 * Item in *Globals → Heading words (cycle on click)*
 */
export interface GlobalsDocumentDataContactWordsItem {
	/**
	 * Word field in *Globals → Heading words (cycle on click)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: globals.contact_words[].word
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	word: prismic.KeyTextField;
}

/**
 * Item in *Globals → Social links*
 */
export interface GlobalsDocumentDataSocialLinksItem {
	/**
	 * Platform field in *Globals → Social links*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: LinkedIn
	 * - **API ID Path**: globals.social_links[].platform
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	platform: prismic.SelectField<"LinkedIn" | "GitHub", "filled">;
	
	/**
	 * Link field in *Globals → Social links*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: globals.social_links[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Globals documents
 */
interface GlobalsDocumentData {
	/**
	 * Full name field in *Globals*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Vinny Nyamu
	 * - **API ID Path**: globals.name
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Site title field in *Globals*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Shown in search results and tabs
	 * - **API ID Path**: globals.site_title
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	site_title: prismic.KeyTextField;
	
	/**
	 * Site description field in *Globals*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: globals.site_description
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	site_description: prismic.KeyTextField;
	
	/**
	 * Wordmark start field in *Globals*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Vinny
	 * - **API ID Path**: globals.brand_prefix
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	brand_prefix: prismic.KeyTextField;
	
	/**
	 * Wordmark highlight field in *Globals*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Builds
	 * - **API ID Path**: globals.brand_accent
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	brand_accent: prismic.KeyTextField;
	
	/**
	 * Wordmark emoji field in *Globals*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: globals.brand_emoji
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	brand_emoji: prismic.KeyTextField;
	
	/**
	 * Location field in *Globals*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Los Angeles, CA
	 * - **API ID Path**: globals.location
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	location: prismic.KeyTextField;
	
	/**
	 * Time zone field in *Globals*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: America/Los_Angeles
	 * - **API ID Path**: globals.time_zone
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	time_zone: prismic.KeyTextField;
	
	/**
	 * Email field in *Globals*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: globals.email
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	email: prismic.KeyTextField;/**
	 * Heading start field in *Globals*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Let’s
	 * - **API ID Path**: globals.contact_before
	 * - **Tab**: Contact
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	contact_before: prismic.KeyTextField;
	
	/**
	 * Heading words (cycle on click) field in *Globals*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: globals.contact_words[]
	 * - **Tab**: Contact
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	contact_words: prismic.GroupField<Simplify<GlobalsDocumentDataContactWordsItem>>;
	
	/**
	 * Heading end field in *Globals*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: something great together.
	 * - **API ID Path**: globals.contact_after
	 * - **Tab**: Contact
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	contact_after: prismic.KeyTextField;
	
	/**
	 * Social links field in *Globals*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: globals.social_links[]
	 * - **Tab**: Contact
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	social_links: prismic.GroupField<Simplify<GlobalsDocumentDataSocialLinksItem>>;
}

/**
 * Globals document from Prismic
 *
 * - **API ID**: `globals`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type GlobalsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<GlobalsDocumentData>, "globals", Lang>;

/**
 * Item in *Home → Headline words (cycle on click)*
 */
export interface HomepageDocumentDataHeadlineWordsItem {
	/**
	 * Word field in *Home → Headline words (cycle on click)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.headline_words[].word
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	word: prismic.KeyTextField;
}

/**
 * Item in *Home → Featured project notes*
 */
export interface HomepageDocumentDataFeaturedNotesItem {
	/**
	 * Label field in *Home → Featured project notes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.featured_notes[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Note field in *Home → Featured project notes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.featured_notes[].note
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	note: prismic.KeyTextField;
}

/**
 * Content for Home documents
 */
interface HomepageDocumentData {
	/**
	 * Headline start field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: I’m Vinny Nyamu, a
	 * - **API ID Path**: homepage.headline_before
	 * - **Tab**: Hero
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	headline_before: prismic.KeyTextField;
	
	/**
	 * Headline words (cycle on click) field in *Home*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.headline_words[]
	 * - **Tab**: Hero
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	headline_words: prismic.GroupField<Simplify<HomepageDocumentDataHeadlineWordsItem>>;
	
	/**
	 * Headline end field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.headline_after
	 * - **Tab**: Hero
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	headline_after: prismic.KeyTextField;
	
	/**
	 * Introduction field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.introduction
	 * - **Tab**: Hero
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	introduction: prismic.KeyTextField;/**
	 * Title field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Work
	 * - **API ID Path**: homepage.work_title
	 * - **Tab**: Work
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	work_title: prismic.KeyTextField;
	
	/**
	 * Intro field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.work_intro
	 * - **Tab**: Work
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	work_intro: prismic.KeyTextField;/**
	 * Title field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Play
	 * - **API ID Path**: homepage.play_title
	 * - **Tab**: Play
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	play_title: prismic.KeyTextField;
	
	/**
	 * Intro field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.play_intro
	 * - **Tab**: Play
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	play_intro: prismic.KeyTextField;
	
	/**
	 * Featured project title field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.featured_title
	 * - **Tab**: Play
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	featured_title: prismic.KeyTextField;
	
	/**
	 * Featured project status field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ongoing
	 * - **API ID Path**: homepage.featured_state
	 * - **Tab**: Play
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	featured_state: prismic.KeyTextField;
	
	/**
	 * Featured project prompt field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.featured_prompt
	 * - **Tab**: Play
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	featured_prompt: prismic.KeyTextField;
	
	/**
	 * Featured project illustration field in *Home*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: pipeline
	 * - **API ID Path**: homepage.featured_scene
	 * - **Tab**: Play
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	featured_scene: prismic.SelectField<"peer-to-peer" | "retrieval" | "pipeline", "filled">;
	
	/**
	 * Featured project notes field in *Home*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.featured_notes[]
	 * - **Tab**: Play
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	featured_notes: prismic.GroupField<Simplify<HomepageDocumentDataFeaturedNotesItem>>;/**
	 * Title field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Story
	 * - **API ID Path**: homepage.about_title
	 * - **Tab**: About
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	about_title: prismic.KeyTextField;
	
	/**
	 * Lead line field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.about_intro
	 * - **Tab**: About
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	about_intro: prismic.KeyTextField;
	
	/**
	 * Story field in *Home*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.story
	 * - **Tab**: About
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	story: prismic.RichTextField;
	
	/**
	 * Portrait field in *Home*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.portrait
	 * - **Tab**: About
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	portrait: prismic.ImageField<never>;/**
	 * Eyebrow field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Infinite FAQ
	 * - **API ID Path**: homepage.faq_eyebrow
	 * - **Tab**: FAQ
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	faq_eyebrow: prismic.KeyTextField;
	
	/**
	 * Title field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.faq_title
	 * - **Tab**: FAQ
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	faq_title: prismic.KeyTextField;
	
	/**
	 * Intro field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.faq_intro
	 * - **Tab**: FAQ
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	faq_intro: prismic.KeyTextField;
	
	/**
	 * Chat greeting field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.faq_greeting
	 * - **Tab**: FAQ
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	faq_greeting: prismic.KeyTextField;
	
	/**
	 * Reply when there is no answer field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.faq_fallback
	 * - **Tab**: FAQ
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	faq_fallback: prismic.KeyTextField;
}

/**
 * Home document from Prismic
 *
 * - **API ID**: `homepage`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HomepageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<HomepageDocumentData>, "homepage", Lang>;

/**
 * Item in *Inspiration group → Links*
 */
export interface InspirationGroupDocumentDataLinksItem {
	/**
	 * Label field in *Inspiration group → Links*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: inspiration_group.links[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Link field in *Inspiration group → Links*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: inspiration_group.links[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Inspiration group documents
 */
interface InspirationGroupDocumentData {
	/**
	 * Heading field in *Inspiration group*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: inspiration_group.heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Links field in *Inspiration group*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: inspiration_group.links[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	links: prismic.GroupField<Simplify<InspirationGroupDocumentDataLinksItem>>;
}

/**
 * Inspiration group document from Prismic
 *
 * - **API ID**: `inspiration_group`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type InspirationGroupDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<InspirationGroupDocumentData>, "inspiration_group", Lang>;

/**
 * Item in *Project → Details*
 */
export interface ProjectDocumentDataMetaItem {
	/**
	 * Label field in *Project → Details*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Role
	 * - **API ID Path**: project.meta[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Value field in *Project → Details*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project.meta[].value
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	value: prismic.KeyTextField;
}

/**
 * Item in *Project → Screenshots*
 */
export interface ProjectDocumentDataImagesItem {
	/**
	 * Image field in *Project → Screenshots*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project.images[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Caption field in *Project → Screenshots*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project.images[].caption
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	caption: prismic.KeyTextField;
	
	/**
	 * Focal point field in *Project → Screenshots*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: center
	 * - **API ID Path**: project.images[].focal_point
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	focal_point: prismic.SelectField<"center" | "top" | "bottom", "filled">;
}

type ProjectDocumentDataSlicesSlice = NarrativeSlice | ListSlice | MetricsSlice | GallerySlice

/**
 * Content for Project documents
 */
interface ProjectDocumentData {
	/**
	 * Title field in *Project*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Tagline field in *Project*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project.tagline
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tagline: prismic.KeyTextField;
	
	/**
	 * Summary field in *Project*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project.summary
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	summary: prismic.KeyTextField;
	
	/**
	 * Opens as field in *Project*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Case study
	 * - **API ID Path**: project.presentation
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	presentation: prismic.SelectField<"Case study" | "External link" | "Archived", "filled">;
	
	/**
	 * Link (external or archived only) field in *Project*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project.link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Case study transition field in *Project*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: circle
	 * - **API ID Path**: project.transition
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	transition: prismic.SelectField<"circle" | "curtain" | "wipe" | "columns" | "slices" | "typewriter" | "stack" | "slide-over" | "cube" | "carousel" | "peel" | "expand", "filled">;
	
	/**
	 * Details field in *Project*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project.meta[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	meta: prismic.GroupField<Simplify<ProjectDocumentDataMetaItem>>;
	
	/**
	 * Screenshots field in *Project*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project.images[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	images: prismic.GroupField<Simplify<ProjectDocumentDataImagesItem>>;/**
	 * Slice Zone field in *Project*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project.slices[]
	 * - **Tab**: Case study
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ProjectDocumentDataSlicesSlice>;
}

/**
 * Project document from Prismic
 *
 * - **API ID**: `project`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ProjectDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ProjectDocumentData>, "project", Lang>;

/**
 * Item in *Side project → Tags*
 */
export interface SideProjectDocumentDataTagsItem {
	/**
	 * Tag field in *Side project → Tags*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: side_project.tags[].tag
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tag: prismic.KeyTextField;
}

type SideProjectDocumentDataSlicesSlice = NarrativeSlice | ListSlice | MetricsSlice | GallerySlice

/**
 * Content for Side project documents
 */
interface SideProjectDocumentData {
	/**
	 * Title field in *Side project*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: side_project.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Summary field in *Side project*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: side_project.summary
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	summary: prismic.KeyTextField;
	
	/**
	 * Status field in *Side project*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: In progress
	 * - **API ID Path**: side_project.state
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	state: prismic.KeyTextField;
	
	/**
	 * Tags field in *Side project*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: side_project.tags[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	tags: prismic.GroupField<Simplify<SideProjectDocumentDataTagsItem>>;
	
	/**
	 * Illustration field in *Side project*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: peer-to-peer
	 * - **API ID Path**: side_project.scene
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	scene: prismic.SelectField<"peer-to-peer" | "retrieval" | "pipeline", "filled">;
	
	/**
	 * Case study transition field in *Side project*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: circle
	 * - **API ID Path**: side_project.transition
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	transition: prismic.SelectField<"circle" | "curtain" | "wipe" | "columns" | "slices" | "typewriter" | "stack" | "slide-over" | "cube" | "carousel" | "peel" | "expand", "filled">;/**
	 * Slice Zone field in *Side project*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: side_project.slices[]
	 * - **Tab**: Case study
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<SideProjectDocumentDataSlicesSlice>;
}

/**
 * Side project document from Prismic
 *
 * - **API ID**: `side_project`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type SideProjectDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<SideProjectDocumentData>, "side_project", Lang>;

/**
 * Content for Timeline entry documents
 */
interface TimelineEntryDocumentData {
	/**
	 * Kind field in *Timeline entry*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Experience
	 * - **API ID Path**: timeline_entry.kind
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	kind: prismic.SelectField<"Experience" | "Award", "filled">;
	
	/**
	 * Title field in *Timeline entry*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Company or award
	 * - **API ID Path**: timeline_entry.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Subtitle field in *Timeline entry*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Role or organization
	 * - **API ID Path**: timeline_entry.subtitle
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subtitle: prismic.KeyTextField;
	
	/**
	 * Period field in *Timeline entry*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: 2024 – now
	 * - **API ID Path**: timeline_entry.period
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	period: prismic.KeyTextField;
}

/**
 * Timeline entry document from Prismic
 *
 * - **API ID**: `timeline_entry`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TimelineEntryDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<TimelineEntryDocumentData>, "timeline_entry", Lang>;

export type AllDocumentTypes = BookDocument | GlobalsDocument | HomepageDocument | InspirationGroupDocument | ProjectDocument | SideProjectDocument | TimelineEntryDocument;

/**
 * Item in *Gallery → Default → Primary → Images*
 */
export interface GallerySliceDefaultPrimaryImagesItem {
	/**
	 * Image field in *Gallery → Default → Primary → Images*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: gallery.default.primary.images[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Caption field in *Gallery → Default → Primary → Images*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: gallery.default.primary.images[].caption
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	caption: prismic.KeyTextField;
	
	/**
	 * Focal point field in *Gallery → Default → Primary → Images*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: center
	 * - **API ID Path**: gallery.default.primary.images[].focal_point
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	focal_point: prismic.SelectField<"center" | "top" | "bottom", "filled">;
}

/**
 * Primary content in *Gallery → Default → Primary*
 */
export interface GallerySliceDefaultPrimary {
	/**
	 * Heading field in *Gallery → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: gallery.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Images field in *Gallery → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: gallery.default.primary.images[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	images: prismic.GroupField<Simplify<GallerySliceDefaultPrimaryImagesItem>>;
}

/**
 * Default variation for Gallery Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type GallerySliceDefault = prismic.SharedSliceVariation<"default", Simplify<GallerySliceDefaultPrimary>, never>;

/**
 * Slice variation for *Gallery*
 */
type GallerySliceVariation = GallerySliceDefault

/**
 * Gallery Shared Slice
 *
 * - **API ID**: `gallery`
 * - **Description**: A heading and screenshots
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type GallerySlice = prismic.SharedSlice<"gallery", GallerySliceVariation>;

/**
 * Item in *List → Default → Primary → Items*
 */
export interface ListSliceDefaultPrimaryItemsItem {
	/**
	 * Item field in *List → Default → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.default.primary.items[].item
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	item: prismic.KeyTextField;
}

/**
 * Primary content in *List → Default → Primary*
 */
export interface ListSliceDefaultPrimary {
	/**
	 * Heading field in *List → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Items field in *List → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<ListSliceDefaultPrimaryItemsItem>>;
}

/**
 * Default variation for List Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ListSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ListSliceDefaultPrimary>, never>;

/**
 * Slice variation for *List*
 */
type ListSliceVariation = ListSliceDefault

/**
 * List Shared Slice
 *
 * - **API ID**: `list`
 * - **Description**: A heading and a bulleted list
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ListSlice = prismic.SharedSlice<"list", ListSliceVariation>;

/**
 * Item in *Metrics → Default → Primary → Metrics*
 */
export interface MetricsSliceDefaultPrimaryItemsItem {
	/**
	 * Value field in *Metrics → Default → Primary → Metrics*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: 40%
	 * - **API ID Path**: metrics.default.primary.items[].value
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	value: prismic.KeyTextField;
	
	/**
	 * Label field in *Metrics → Default → Primary → Metrics*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: metrics.default.primary.items[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
}

/**
 * Primary content in *Metrics → Default → Primary*
 */
export interface MetricsSliceDefaultPrimary {
	/**
	 * Heading field in *Metrics → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: metrics.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Metrics field in *Metrics → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: metrics.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<MetricsSliceDefaultPrimaryItemsItem>>;
}

/**
 * Default variation for Metrics Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MetricsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<MetricsSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Metrics*
 */
type MetricsSliceVariation = MetricsSliceDefault

/**
 * Metrics Shared Slice
 *
 * - **API ID**: `metrics`
 * - **Description**: A heading and numbers with labels
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MetricsSlice = prismic.SharedSlice<"metrics", MetricsSliceVariation>;

/**
 * Primary content in *Narrative → Default → Primary*
 */
export interface NarrativeSliceDefaultPrimary {
	/**
	 * Heading field in *Narrative → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: narrative.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Body field in *Narrative → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: narrative.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
}

/**
 * Default variation for Narrative Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type NarrativeSliceDefault = prismic.SharedSliceVariation<"default", Simplify<NarrativeSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Narrative*
 */
type NarrativeSliceVariation = NarrativeSliceDefault

/**
 * Narrative Shared Slice
 *
 * - **API ID**: `narrative`
 * - **Description**: A heading and paragraphs
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type NarrativeSlice = prismic.SharedSlice<"narrative", NarrativeSliceVariation>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			BookDocument,
			BookDocumentData,
			BookDocumentDataLessonsItem,
			GlobalsDocument,
			GlobalsDocumentData,
			GlobalsDocumentDataContactWordsItem,
			GlobalsDocumentDataSocialLinksItem,
			HomepageDocument,
			HomepageDocumentData,
			HomepageDocumentDataHeadlineWordsItem,
			HomepageDocumentDataFeaturedNotesItem,
			InspirationGroupDocument,
			InspirationGroupDocumentData,
			InspirationGroupDocumentDataLinksItem,
			ProjectDocument,
			ProjectDocumentData,
			ProjectDocumentDataMetaItem,
			ProjectDocumentDataImagesItem,
			ProjectDocumentDataSlicesSlice,
			SideProjectDocument,
			SideProjectDocumentData,
			SideProjectDocumentDataTagsItem,
			SideProjectDocumentDataSlicesSlice,
			TimelineEntryDocument,
			TimelineEntryDocumentData,
			AllDocumentTypes,
			GallerySlice,
			GallerySliceDefaultPrimaryImagesItem,
			GallerySliceDefaultPrimary,
			GallerySliceVariation,
			GallerySliceDefault,
			ListSlice,
			ListSliceDefaultPrimaryItemsItem,
			ListSliceDefaultPrimary,
			ListSliceVariation,
			ListSliceDefault,
			MetricsSlice,
			MetricsSliceDefaultPrimaryItemsItem,
			MetricsSliceDefaultPrimary,
			MetricsSliceVariation,
			MetricsSliceDefault,
			NarrativeSlice,
			NarrativeSliceDefaultPrimary,
			NarrativeSliceVariation,
			NarrativeSliceDefault
		}
	}
}