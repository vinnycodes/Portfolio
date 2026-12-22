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
 * Content for Ask Vinny: answer documents
 */
interface AskAnswerDocumentData {
	/**
	 * Question field in *Ask Vinny: answer*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: What have you built at Meltwater?
	 * - **API ID Path**: ask_answer.question
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	question: prismic.KeyTextField;
	
	/**
	 * Answer field in *Ask Vinny: answer*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: The approved answer, about Vinny (“Vinny led…”)
	 * - **API ID Path**: ask_answer.answer
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	answer: prismic.RichTextField;
	
	/**
	 * Show as a suggested question field in *Ask Vinny: answer*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: ask_answer.suggested
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	suggested: prismic.BooleanField;
}

/**
 * Ask Vinny: answer document from Prismic
 *
 * - **API ID**: `ask_answer`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AskAnswerDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<AskAnswerDocumentData>, "ask_answer", Lang>;

/**
 * Content for Ask Vinny: background documents
 */
interface AskBackgroundDocumentData {
	/**
	 * Background field in *Ask Vinny: background*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Résumé and anything else the case studies don’t cover
	 * - **API ID Path**: ask_background.background
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	background: prismic.RichTextField;
}

/**
 * Ask Vinny: background document from Prismic
 *
 * - **API ID**: `ask_background`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AskBackgroundDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<AskBackgroundDocumentData>, "ask_background", Lang>;

/**
 * Item in *Current inspiration → Groups → Links*
 */
export interface CurrentInspirationDocumentDataGroupsLinksItem {
	/**
	 * Label field in *Current inspiration → Groups → Links*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: current_inspiration.groups[].links[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Link field in *Current inspiration → Groups → Links*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: current_inspiration.groups[].links[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *Current inspiration → Groups*
 */
export interface CurrentInspirationDocumentDataGroupsItem {
	/**
	 * Heading field in *Current inspiration → Groups*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Developers I follow
	 * - **API ID Path**: current_inspiration.groups[].heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Links field in *Current inspiration → Groups*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: current_inspiration.groups[].links[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	links: prismic.NestedGroupField<Simplify<CurrentInspirationDocumentDataGroupsLinksItem>>;
}

/**
 * Content for Current inspiration documents
 */
interface CurrentInspirationDocumentData {
	/**
	 * Title field in *Current inspiration*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Current inspiration
	 * - **API ID Path**: current_inspiration.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Intro field in *Current inspiration*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: current_inspiration.intro
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Groups field in *Current inspiration*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: current_inspiration.groups[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	groups: prismic.GroupField<Simplify<CurrentInspirationDocumentDataGroupsItem>>;
}

/**
 * Current inspiration document from Prismic
 *
 * - **API ID**: `current_inspiration`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type CurrentInspirationDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<CurrentInspirationDocumentData>, "current_inspiration", Lang>;

/**
 * Item in *Current notes → Notes*
 */
export interface CurrentNotesDocumentDataNotesItem {
	/**
	 * Note field in *Current notes → Notes*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: current_notes.notes[].note
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	note: prismic.ContentRelationshipField<"note">;
}

/**
 * Content for Current notes documents
 */
interface CurrentNotesDocumentData {
	/**
	 * Title field in *Current notes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Current notes
	 * - **API ID Path**: current_notes.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Intro field in *Current notes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: current_notes.intro
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Notes field in *Current notes*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: current_notes.notes[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	notes: prismic.GroupField<Simplify<CurrentNotesDocumentDataNotesItem>>;
}

/**
 * Current notes document from Prismic
 *
 * - **API ID**: `current_notes`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type CurrentNotesDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<CurrentNotesDocumentData>, "current_notes", Lang>;

/**
 * Item in *Current reads → Reads*
 */
export interface CurrentReadsDocumentDataReadsItem {
	/**
	 * Read field in *Current reads → Reads*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: current_reads.reads[].read
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	read: prismic.ContentRelationshipField<"read">;
}

/**
 * Content for Current reads documents
 */
interface CurrentReadsDocumentData {
	/**
	 * Title field in *Current reads*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Current reads
	 * - **API ID Path**: current_reads.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Intro field in *Current reads*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: current_reads.intro
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Reads field in *Current reads*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: current_reads.reads[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	reads: prismic.GroupField<Simplify<CurrentReadsDocumentDataReadsItem>>;
}

/**
 * Current reads document from Prismic
 *
 * - **API ID**: `current_reads`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type CurrentReadsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<CurrentReadsDocumentData>, "current_reads", Lang>;

type FlightstoryDocumentDataSlicesSlice = FsHeroSlice | FsWhySlice | FsBriefSlice | FsWorkSlice | FsRoleSlice | FsCultureSlice | FsConceptSlice | AboutSlice | FaqSlice

/**
 * Content for FlightStory documents
 */
interface FlightstoryDocumentData {
	/**
	 * Slice Zone field in *FlightStory*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: flightstory.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<FlightstoryDocumentDataSlicesSlice>;
}

/**
 * FlightStory document from Prismic
 *
 * - **API ID**: `flightstory`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type FlightstoryDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<FlightstoryDocumentData>, "flightstory", Lang>;

/**
 * Item in *FS Project → Tags*
 */
export interface FsProjectDocumentDataTagsItem {
	/**
	 * Tag field in *FS Project → Tags*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_project.tags[].tag
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tag: prismic.KeyTextField;
}

type FsProjectDocumentDataSlicesSlice = NarrativeSlice | ListSlice | MetricsSlice | GallerySlice

/**
 * Content for FS Project documents
 */
interface FsProjectDocumentData {
	/**
	 * Title field in *FS Project*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_project.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Summary field in *FS Project*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_project.summary
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	summary: prismic.KeyTextField;
	
	/**
	 * Shown under project field in *FS Project*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_project.parent
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	parent: prismic.ContentRelationshipField<"project">;
	
	/**
	 * Illustration field in *FS Project*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: cache-first
	 * - **API ID Path**: fs_project.scene
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	scene: prismic.SelectField<"cache-first" | "monorepo" | "connected" | "standards", "filled">;
	
	/**
	 * Tags field in *FS Project*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_project.tags[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	tags: prismic.GroupField<Simplify<FsProjectDocumentDataTagsItem>>;
	
	/**
	 * Case study transition field in *FS Project*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: circle
	 * - **API ID Path**: fs_project.transition
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	transition: prismic.SelectField<"circle" | "curtain" | "wipe" | "columns" | "slices" | "typewriter" | "stack" | "slide-over" | "cube" | "carousel" | "peel" | "expand", "filled">;/**
	 * Slice Zone field in *FS Project*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_project.slices[]
	 * - **Tab**: Case study
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<FsProjectDocumentDataSlicesSlice>;
}

/**
 * FS Project document from Prismic
 *
 * - **API ID**: `fs_project`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type FsProjectDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<FsProjectDocumentData>, "fs_project", Lang>;

/**
 * Content for Globals documents
 */
interface GlobalsDocumentData {
	/**
	 * Contact button text field in *Globals*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Let’s work together
	 * - **API ID Path**: globals.contact_label
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	contact_label: prismic.KeyTextField;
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

type HomepageDocumentDataSlicesSlice = HeroSlice | WorkSlice | PlaySlice | AboutSlice | FaqSlice

/**
 * Content for Home documents
 */
interface HomepageDocumentData {
	/**
	 * Slice Zone field in *Home*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<HomepageDocumentDataSlicesSlice>;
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
 * Content for Note documents
 */
interface NoteDocumentData {
	/**
	 * Title field in *Note*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: note.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Body field in *Note*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: note.body
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Link or source field in *Note*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: note.link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Image field in *Note*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: note.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Note document from Prismic
 *
 * - **API ID**: `note`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type NoteDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<NoteDocumentData>, "note", Lang>;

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
 * Item in *Read → Lessons*
 */
export interface ReadDocumentDataLessonsItem {
	/**
	 * Lesson field in *Read → Lessons*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: read.lessons[].lesson
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lesson: prismic.KeyTextField;
}

/**
 * Content for Read documents
 */
interface ReadDocumentData {
	/**
	 * Title field in *Read*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: read.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Author field in *Read*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: read.author
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	author: prismic.KeyTextField;
	
	/**
	 * Link (used when there are no notes) field in *Read*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: read.link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;/**
	 * What it is about field in *Read*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: read.note
	 * - **Tab**: Notes
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	note: prismic.KeyTextField;
	
	/**
	 * Why I picked it up field in *Read*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: read.why
	 * - **Tab**: Notes
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	why: prismic.KeyTextField;
	
	/**
	 * Lessons field in *Read*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: read.lessons[]
	 * - **Tab**: Notes
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	lessons: prismic.GroupField<Simplify<ReadDocumentDataLessonsItem>>;
	
	/**
	 * How I am applying it field in *Read*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: read.applying
	 * - **Tab**: Notes
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	applying: prismic.KeyTextField;
}

/**
 * Read document from Prismic
 *
 * - **API ID**: `read`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ReadDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ReadDocumentData>, "read", Lang>;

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

/**
 * Item in *Side project → Tappable notes (when featured)*
 */
export interface SideProjectDocumentDataNotesItem {
	/**
	 * Label field in *Side project → Tappable notes (when featured)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: side_project.notes[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Note field in *Side project → Tappable notes (when featured)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: side_project.notes[].note
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	note: prismic.KeyTextField;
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
	 * Prompt (when featured) field in *Side project*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Tap a piece to see what it does.
	 * - **API ID Path**: side_project.prompt
	 * - **Tab**: Featured
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	prompt: prismic.KeyTextField;
	
	/**
	 * Tappable notes (when featured) field in *Side project*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: side_project.notes[]
	 * - **Tab**: Featured
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	notes: prismic.GroupField<Simplify<SideProjectDocumentDataNotesItem>>;/**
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

export type AllDocumentTypes = AskAnswerDocument | AskBackgroundDocument | CurrentInspirationDocument | CurrentNotesDocument | CurrentReadsDocument | FlightstoryDocument | FsProjectDocument | GlobalsDocument | HomepageDocument | NoteDocument | ProjectDocument | ReadDocument | SideProjectDocument;

/**
 * Item in *About → Default → Primary → Experience (most recent first)*
 */
export interface AboutSliceDefaultPrimaryExperienceItem {
	/**
	 * Title field in *About → Default → Primary → Experience (most recent first)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Company or award
	 * - **API ID Path**: about.default.primary.experience[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Subtitle field in *About → Default → Primary → Experience (most recent first)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Role or organization
	 * - **API ID Path**: about.default.primary.experience[].subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subtitle: prismic.KeyTextField;
	
	/**
	 * Period field in *About → Default → Primary → Experience (most recent first)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: 2024 – now
	 * - **API ID Path**: about.default.primary.experience[].period
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	period: prismic.KeyTextField;
}

/**
 * Item in *About → Default → Primary → Awards*
 */
export interface AboutSliceDefaultPrimaryAwardsItem {
	/**
	 * Title field in *About → Default → Primary → Awards*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Company or award
	 * - **API ID Path**: about.default.primary.awards[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Subtitle field in *About → Default → Primary → Awards*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Role or organization
	 * - **API ID Path**: about.default.primary.awards[].subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subtitle: prismic.KeyTextField;
	
	/**
	 * Period field in *About → Default → Primary → Awards*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: 2024 – now
	 * - **API ID Path**: about.default.primary.awards[].period
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	period: prismic.KeyTextField;
}

/**
 * Primary content in *About → Default → Primary*
 */
export interface AboutSliceDefaultPrimary {
	/**
	 * Title field in *About → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Story
	 * - **API ID Path**: about.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Lead line field in *About → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Story field in *About → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about.default.primary.story
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	story: prismic.RichTextField;
	
	/**
	 * Portrait field in *About → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about.default.primary.portrait
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	portrait: prismic.ImageField<never>;
	
	/**
	 * Experience (most recent first) field in *About → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about.default.primary.experience[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	experience: prismic.GroupField<Simplify<AboutSliceDefaultPrimaryExperienceItem>>;
	
	/**
	 * Awards field in *About → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about.default.primary.awards[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	awards: prismic.GroupField<Simplify<AboutSliceDefaultPrimaryAwardsItem>>;
}

/**
 * Default variation for About Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type AboutSliceDefault = prismic.SharedSliceVariation<"default", Simplify<AboutSliceDefaultPrimary>, never>;

/**
 * Slice variation for *About*
 */
type AboutSliceVariation = AboutSliceDefault

/**
 * About Shared Slice
 *
 * - **API ID**: `about`
 * - **Description**: Story, portrait, experience and awards
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type AboutSlice = prismic.SharedSlice<"about", AboutSliceVariation>;

/**
 * Primary content in *Faq → Default → Primary*
 */
export interface FaqSliceDefaultPrimary {
	/**
	 * Eyebrow field in *Faq → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Infinite FAQ
	 * - **API ID Path**: faq.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Title field in *Faq → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ask about Vinny
	 * - **API ID Path**: faq.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Description field in *Faq → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faq.default.primary.description
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	description: prismic.KeyTextField;
}

/**
 * Default variation for Faq Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FaqSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FaqSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Faq*
 */
type FaqSliceVariation = FaqSliceDefault

/**
 * Faq Shared Slice
 *
 * - **API ID**: `faq`
 * - **Description**: The Infinite FAQ heading in the footer
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FaqSlice = prismic.SharedSlice<"faq", FaqSliceVariation>;

/**
 * Primary content in *FS Monday brief → Default → Primary*
 */
export interface FsBriefSliceDefaultPrimary {
	/**
	 * Title field in *FS Monday brief → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: The Monday brief
	 * - **API ID Path**: fs_brief.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Intro field in *FS Monday brief → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_brief.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Footnote field in *FS Monday brief → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_brief.default.primary.footnote
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	footnote: prismic.KeyTextField;
}

/**
 * Default variation for FS Monday brief Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FsBriefSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FsBriefSliceDefaultPrimary>, never>;

/**
 * Slice variation for *FS Monday brief*
 */
type FsBriefSliceVariation = FsBriefSliceDefault

/**
 * FS Monday brief Shared Slice
 *
 * - **API ID**: `fs_brief`
 * - **Description**: The interactive brief demo; its sample briefs are in code
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FsBriefSlice = prismic.SharedSlice<"fs_brief", FsBriefSliceVariation>;

/**
 * Item in *FS What we could build next → Default → Primary → Plan*
 */
export interface FsConceptSliceDefaultPrimaryPlanItem {
	/**
	 * Label field in *FS What we could build next → Default → Primary → Plan*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: First version
	 * - **API ID Path**: fs_concept.default.primary.plan[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Text field in *FS What we could build next → Default → Primary → Plan*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_concept.default.primary.plan[].text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Item in *FS What we could build next → Default → Primary → Side projects*
 */
export interface FsConceptSliceDefaultPrimarySideProjectsItem {
	/**
	 * Side project field in *FS What we could build next → Default → Primary → Side projects*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_concept.default.primary.side_projects[].side_project
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	side_project: prismic.ContentRelationshipField<"side_project">;
}

/**
 * Primary content in *FS What we could build next → Default → Primary*
 */
export interface FsConceptSliceDefaultPrimary {
	/**
	 * Title field in *FS What we could build next → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: What we could build next
	 * - **API ID Path**: fs_concept.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Concept name field in *FS What we could build next → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: StevensNotes
	 * - **API ID Path**: fs_concept.default.primary.name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Intro (bold the concept name) field in *FS What we could build next → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_concept.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	intro: prismic.RichTextField;
	
	/**
	 * Plan field in *FS What we could build next → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_concept.default.primary.plan[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	plan: prismic.GroupField<Simplify<FsConceptSliceDefaultPrimaryPlanItem>>;
	
	/**
	 * Disclaimer field in *FS What we could build next → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_concept.default.primary.disclaimer
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	disclaimer: prismic.KeyTextField;
	
	/**
	 * Side projects title field in *FS What we could build next → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_concept.default.primary.side_projects_title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	side_projects_title: prismic.KeyTextField;
	
	/**
	 * Side projects field in *FS What we could build next → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_concept.default.primary.side_projects[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	side_projects: prismic.GroupField<Simplify<FsConceptSliceDefaultPrimarySideProjectsItem>>;
}

/**
 * Default variation for FS What we could build next Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FsConceptSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FsConceptSliceDefaultPrimary>, never>;

/**
 * Slice variation for *FS What we could build next*
 */
type FsConceptSliceVariation = FsConceptSliceDefault

/**
 * FS What we could build next Shared Slice
 *
 * - **API ID**: `fs_concept`
 * - **Description**: A concept demo (its sample notes are in code), then side projects
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FsConceptSlice = prismic.SharedSlice<"fs_concept", FsConceptSliceVariation>;

/**
 * Item in *FS Culture questions → Default → Primary → Questions*
 */
export interface FsCultureSliceDefaultPrimaryQuestionsItem {
	/**
	 * Question field in *FS Culture questions → Default → Primary → Questions*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_culture.default.primary.questions[].question
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	question: prismic.KeyTextField;
	
	/**
	 * Answer field in *FS Culture questions → Default → Primary → Questions*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_culture.default.primary.questions[].answer
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	answer: prismic.RichTextField;
}

/**
 * Primary content in *FS Culture questions → Default → Primary*
 */
export interface FsCultureSliceDefaultPrimary {
	/**
	 * Title field in *FS Culture questions → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Culture questions
	 * - **API ID Path**: fs_culture.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Intro field in *FS Culture questions → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_culture.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Questions field in *FS Culture questions → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_culture.default.primary.questions[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	questions: prismic.GroupField<Simplify<FsCultureSliceDefaultPrimaryQuestionsItem>>;
}

/**
 * Default variation for FS Culture questions Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FsCultureSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FsCultureSliceDefaultPrimary>, never>;

/**
 * Slice variation for *FS Culture questions*
 */
type FsCultureSliceVariation = FsCultureSliceDefault

/**
 * FS Culture questions Shared Slice
 *
 * - **API ID**: `fs_culture`
 * - **Description**: Questions whose answers sit behind paper walls
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FsCultureSlice = prismic.SharedSlice<"fs_culture", FsCultureSliceVariation>;

/**
 * Item in *FS Hero → Default → Primary → Statement lines*
 */
export interface FsHeroSliceDefaultPrimaryLinesItem {
	/**
	 * Line field in *FS Hero → Default → Primary → Statement lines*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: IDEAS
	 * - **API ID Path**: fs_hero.default.primary.lines[].line
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	line: prismic.KeyTextField;
}

/**
 * Item in *FS Hero → Default → Primary → Last word (cycles on click)*
 */
export interface FsHeroSliceDefaultPrimaryLastWordsItem {
	/**
	 * Word field in *FS Hero → Default → Primary → Last word (cycles on click)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: PRODUCTS
	 * - **API ID Path**: fs_hero.default.primary.last_words[].word
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	word: prismic.KeyTextField;
}

/**
 * Item in *FS Hero → Default → Primary → Introduction words (cycle on click)*
 */
export interface FsHeroSliceDefaultPrimaryHeadlineWordsItem {
	/**
	 * Word field in *FS Hero → Default → Primary → Introduction words (cycle on click)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_hero.default.primary.headline_words[].word
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	word: prismic.KeyTextField;
}

/**
 * Item in *FS Hero → Default → Primary → Floating cards (the picture comes from the section)*
 */
export interface FsHeroSliceDefaultPrimaryCardsItem {
	/**
	 * Label field in *FS Hero → Default → Primary → Floating cards (the picture comes from the section)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: BRIEFS
	 * - **API ID Path**: fs_hero.default.primary.cards[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Caption field in *FS Hero → Default → Primary → Floating cards (the picture comes from the section)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_hero.default.primary.cards[].caption
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	caption: prismic.KeyTextField;
	
	/**
	 * Links to field in *FS Hero → Default → Primary → Floating cards (the picture comes from the section)*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: brief
	 * - **API ID Path**: fs_hero.default.primary.cards[].target
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	target: prismic.SelectField<"about" | "brief" | "work" | "play", "filled">;
}

/**
 * Primary content in *FS Hero → Default → Primary*
 */
export interface FsHeroSliceDefaultPrimary {
	/**
	 * Kicker field in *FS Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: I TURN
	 * - **API ID Path**: fs_hero.default.primary.kicker
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	kicker: prismic.KeyTextField;
	
	/**
	 * Statement lines field in *FS Hero → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_hero.default.primary.lines[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	lines: prismic.GroupField<Simplify<FsHeroSliceDefaultPrimaryLinesItem>>;
	
	/**
	 * Last word (cycles on click) field in *FS Hero → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_hero.default.primary.last_words[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	last_words: prismic.GroupField<Simplify<FsHeroSliceDefaultPrimaryLastWordsItem>>;
	
	/**
	 * Introduction start field in *FS Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: I’m Vinny Nyamu, a
	 * - **API ID Path**: fs_hero.default.primary.headline_before
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	headline_before: prismic.KeyTextField;
	
	/**
	 * Introduction words (cycle on click) field in *FS Hero → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_hero.default.primary.headline_words[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	headline_words: prismic.GroupField<Simplify<FsHeroSliceDefaultPrimaryHeadlineWordsItem>>;
	
	/**
	 * Introduction end field in *FS Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: obsessed with the art of building.
	 * - **API ID Path**: fs_hero.default.primary.headline_after
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	headline_after: prismic.KeyTextField;
	
	/**
	 * Lede field in *FS Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_hero.default.primary.lede
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lede: prismic.KeyTextField;
	
	/**
	 * Main button field in *FS Hero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: A section such as #brief, or a URL
	 * - **API ID Path**: fs_hero.default.primary.primary
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	primary: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Second button field in *FS Hero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: A section such as #work, or a URL
	 * - **API ID Path**: fs_hero.default.primary.secondary
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	secondary: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Location field in *FS Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Los Angeles
	 * - **API ID Path**: fs_hero.default.primary.location
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	location: prismic.KeyTextField;
	
	/**
	 * Floating cards (the picture comes from the section) field in *FS Hero → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_hero.default.primary.cards[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	cards: prismic.GroupField<Simplify<FsHeroSliceDefaultPrimaryCardsItem>>;
}

/**
 * Default variation for FS Hero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FsHeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FsHeroSliceDefaultPrimary>, never>;

/**
 * Slice variation for *FS Hero*
 */
type FsHeroSliceVariation = FsHeroSliceDefault

/**
 * FS Hero Shared Slice
 *
 * - **API ID**: `fs_hero`
 * - **Description**: Giant statement with a cycling last word, then the introduction
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FsHeroSlice = prismic.SharedSlice<"fs_hero", FsHeroSliceVariation>;

/**
 * Item in *FS Role fit → Default → Primary → Rows*
 */
export interface FsRoleSliceDefaultPrimaryRowsItem {
	/**
	 * Requirement field in *FS Role fit → Default → Primary → Rows*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_role.default.primary.rows[].heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Where I’ve done it field in *FS Role fit → Default → Primary → Rows*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_role.default.primary.rows[].text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Primary content in *FS Role fit → Default → Primary*
 */
export interface FsRoleSliceDefaultPrimary {
	/**
	 * Title field in *FS Role fit → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: The role, line by line
	 * - **API ID Path**: fs_role.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Intro field in *FS Role fit → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_role.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Rows field in *FS Role fit → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_role.default.primary.rows[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	rows: prismic.GroupField<Simplify<FsRoleSliceDefaultPrimaryRowsItem>>;
}

/**
 * Default variation for FS Role fit Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FsRoleSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FsRoleSliceDefaultPrimary>, never>;

/**
 * Slice variation for *FS Role fit*
 */
type FsRoleSliceVariation = FsRoleSliceDefault

/**
 * FS Role fit Shared Slice
 *
 * - **API ID**: `fs_role`
 * - **Description**: What the posting asks for, and where it has been done
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FsRoleSlice = prismic.SharedSlice<"fs_role", FsRoleSliceVariation>;

/**
 * Item in *FS Why FlightStory → Default → Primary → Eras*
 */
export interface FsWhySliceDefaultPrimaryErasItem {
	/**
	 * Label field in *FS Why FlightStory → Default → Primary → Eras*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: 1930s
	 * - **API ID Path**: fs_why.default.primary.eras[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Name field in *FS Why FlightStory → Default → Primary → Eras*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_why.default.primary.eras[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Text field in *FS Why FlightStory → Default → Primary → Eras*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_why.default.primary.eras[].text
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	text: prismic.KeyTextField;
}

/**
 * Primary content in *FS Why FlightStory → Default → Primary*
 */
export interface FsWhySliceDefaultPrimary {
	/**
	 * Title field in *FS Why FlightStory → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Why FlightStory
	 * - **API ID Path**: fs_why.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Quote field in *FS Why FlightStory → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_why.default.primary.quote
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	quote: prismic.KeyTextField;
	
	/**
	 * Eras field in *FS Why FlightStory → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_why.default.primary.eras[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	eras: prismic.GroupField<Simplify<FsWhySliceDefaultPrimaryErasItem>>;
}

/**
 * Default variation for FS Why FlightStory Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FsWhySliceDefault = prismic.SharedSliceVariation<"default", Simplify<FsWhySliceDefaultPrimary>, never>;

/**
 * Slice variation for *FS Why FlightStory*
 */
type FsWhySliceVariation = FsWhySliceDefault

/**
 * FS Why FlightStory Shared Slice
 *
 * - **API ID**: `fs_why`
 * - **Description**: A quote over a row of eras
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FsWhySlice = prismic.SharedSlice<"fs_why", FsWhySliceVariation>;

/**
 * Item in *FS Work → Default → Primary → Projects*
 */
export interface FsWorkSliceDefaultPrimaryProjectsItem {
	/**
	 * Project field in *FS Work → Default → Primary → Projects*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_work.default.primary.projects[].project
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	project: prismic.ContentRelationshipField<"project">;
}

/**
 * Item in *FS Work → Default → Primary → Highlights (each shows under its parent project)*
 */
export interface FsWorkSliceDefaultPrimaryHighlightsItem {
	/**
	 * FS Project field in *FS Work → Default → Primary → Highlights (each shows under its parent project)*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_work.default.primary.highlights[].highlight
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	highlight: prismic.ContentRelationshipField<"fs_project">;
}

/**
 * Primary content in *FS Work → Default → Primary*
 */
export interface FsWorkSliceDefaultPrimary {
	/**
	 * Title field in *FS Work → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Work
	 * - **API ID Path**: fs_work.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Intro field in *FS Work → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_work.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Projects field in *FS Work → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_work.default.primary.projects[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	projects: prismic.GroupField<Simplify<FsWorkSliceDefaultPrimaryProjectsItem>>;
	
	/**
	 * Highlights (each shows under its parent project) field in *FS Work → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: fs_work.default.primary.highlights[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	highlights: prismic.GroupField<Simplify<FsWorkSliceDefaultPrimaryHighlightsItem>>;
}

/**
 * Default variation for FS Work Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FsWorkSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FsWorkSliceDefaultPrimary>, never>;

/**
 * Slice variation for *FS Work*
 */
type FsWorkSliceVariation = FsWorkSliceDefault

/**
 * FS Work Shared Slice
 *
 * - **API ID**: `fs_work`
 * - **Description**: Projects in order, each with its FS Project highlights as cards
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FsWorkSlice = prismic.SharedSlice<"fs_work", FsWorkSliceVariation>;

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
 * Item in *Hero → Default → Primary → Headline words (cycle on click)*
 */
export interface HeroSliceDefaultPrimaryHeadlineWordsItem {
	/**
	 * Word field in *Hero → Default → Primary → Headline words (cycle on click)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.headline_words[].word
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	word: prismic.KeyTextField;
}

/**
 * Primary content in *Hero → Default → Primary*
 */
export interface HeroSliceDefaultPrimary {
	/**
	 * Headline start field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: I’m Vinny Nyamu, a
	 * - **API ID Path**: hero.default.primary.headline_before
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	headline_before: prismic.KeyTextField;
	
	/**
	 * Headline words (cycle on click) field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.headline_words[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	headline_words: prismic.GroupField<Simplify<HeroSliceDefaultPrimaryHeadlineWordsItem>>;
	
	/**
	 * Headline end field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.headline_after
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	headline_after: prismic.KeyTextField;
	
	/**
	 * Introduction field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.introduction
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	introduction: prismic.KeyTextField;
}

/**
 * Default variation for Hero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<HeroSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Hero*
 */
type HeroSliceVariation = HeroSliceDefault

/**
 * Hero Shared Slice
 *
 * - **API ID**: `hero`
 * - **Description**: The headline and introduction at the top of the page
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSlice = prismic.SharedSlice<"hero", HeroSliceVariation>;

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

/**
 * Item in *Play → Default → Primary → Side projects*
 */
export interface PlaySliceDefaultPrimarySideProjectsItem {
	/**
	 * Side project field in *Play → Default → Primary → Side projects*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: play.default.primary.side_projects[].side_project
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	side_project: prismic.ContentRelationshipField<"side_project">;
}

/**
 * Primary content in *Play → Default → Primary*
 */
export interface PlaySliceDefaultPrimary {
	/**
	 * Title field in *Play → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Play
	 * - **API ID Path**: play.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Intro field in *Play → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: play.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Featured side project field in *Play → Default → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: play.default.primary.featured
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	featured: prismic.ContentRelationshipField<"side_project">;
	
	/**
	 * Side projects field in *Play → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: play.default.primary.side_projects[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	side_projects: prismic.GroupField<Simplify<PlaySliceDefaultPrimarySideProjectsItem>>;
	
	/**
	 * Current reads field in *Play → Default → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: play.default.primary.reads
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	reads: prismic.ContentRelationshipField<"current_reads">;
	
	/**
	 * Current notes field in *Play → Default → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: play.default.primary.notes
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	notes: prismic.ContentRelationshipField<"current_notes">;
	
	/**
	 * Current inspiration field in *Play → Default → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: play.default.primary.inspiration
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	inspiration: prismic.ContentRelationshipField<"current_inspiration">;
}

/**
 * Default variation for Play Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type PlaySliceDefault = prismic.SharedSliceVariation<"default", Simplify<PlaySliceDefaultPrimary>, never>;

/**
 * Slice variation for *Play*
 */
type PlaySliceVariation = PlaySliceDefault

/**
 * Play Shared Slice
 *
 * - **API ID**: `play`
 * - **Description**: Side projects, the featured one, and the reads, notes and inspiration cards
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type PlaySlice = prismic.SharedSlice<"play", PlaySliceVariation>;

/**
 * Item in *Work → Default → Primary → Projects*
 */
export interface WorkSliceDefaultPrimaryProjectsItem {
	/**
	 * Project field in *Work → Default → Primary → Projects*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: work.default.primary.projects[].project
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	project: prismic.ContentRelationshipField<"project">;
}

/**
 * Primary content in *Work → Default → Primary*
 */
export interface WorkSliceDefaultPrimary {
	/**
	 * Title field in *Work → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Work
	 * - **API ID Path**: work.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Intro field in *Work → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: work.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Projects field in *Work → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: work.default.primary.projects[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	projects: prismic.GroupField<Simplify<WorkSliceDefaultPrimaryProjectsItem>>;
}

/**
 * Default variation for Work Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type WorkSliceDefault = prismic.SharedSliceVariation<"default", Simplify<WorkSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Work*
 */
type WorkSliceVariation = WorkSliceDefault

/**
 * Work Shared Slice
 *
 * - **API ID**: `work`
 * - **Description**: Projects, in the order listed
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type WorkSlice = prismic.SharedSlice<"work", WorkSliceVariation>;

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
			AskAnswerDocument,
			AskAnswerDocumentData,
			AskBackgroundDocument,
			AskBackgroundDocumentData,
			CurrentInspirationDocument,
			CurrentInspirationDocumentData,
			CurrentInspirationDocumentDataGroupsLinksItem,
			CurrentInspirationDocumentDataGroupsItem,
			CurrentNotesDocument,
			CurrentNotesDocumentData,
			CurrentNotesDocumentDataNotesItem,
			CurrentReadsDocument,
			CurrentReadsDocumentData,
			CurrentReadsDocumentDataReadsItem,
			FlightstoryDocument,
			FlightstoryDocumentData,
			FlightstoryDocumentDataSlicesSlice,
			FsProjectDocument,
			FsProjectDocumentData,
			FsProjectDocumentDataTagsItem,
			FsProjectDocumentDataSlicesSlice,
			GlobalsDocument,
			GlobalsDocumentData,
			HomepageDocument,
			HomepageDocumentData,
			HomepageDocumentDataSlicesSlice,
			NoteDocument,
			NoteDocumentData,
			ProjectDocument,
			ProjectDocumentData,
			ProjectDocumentDataMetaItem,
			ProjectDocumentDataImagesItem,
			ProjectDocumentDataSlicesSlice,
			ReadDocument,
			ReadDocumentData,
			ReadDocumentDataLessonsItem,
			SideProjectDocument,
			SideProjectDocumentData,
			SideProjectDocumentDataTagsItem,
			SideProjectDocumentDataNotesItem,
			SideProjectDocumentDataSlicesSlice,
			AllDocumentTypes,
			AboutSlice,
			AboutSliceDefaultPrimaryExperienceItem,
			AboutSliceDefaultPrimaryAwardsItem,
			AboutSliceDefaultPrimary,
			AboutSliceVariation,
			AboutSliceDefault,
			FaqSlice,
			FaqSliceDefaultPrimary,
			FaqSliceVariation,
			FaqSliceDefault,
			FsBriefSlice,
			FsBriefSliceDefaultPrimary,
			FsBriefSliceVariation,
			FsBriefSliceDefault,
			FsConceptSlice,
			FsConceptSliceDefaultPrimaryPlanItem,
			FsConceptSliceDefaultPrimarySideProjectsItem,
			FsConceptSliceDefaultPrimary,
			FsConceptSliceVariation,
			FsConceptSliceDefault,
			FsCultureSlice,
			FsCultureSliceDefaultPrimaryQuestionsItem,
			FsCultureSliceDefaultPrimary,
			FsCultureSliceVariation,
			FsCultureSliceDefault,
			FsHeroSlice,
			FsHeroSliceDefaultPrimaryLinesItem,
			FsHeroSliceDefaultPrimaryLastWordsItem,
			FsHeroSliceDefaultPrimaryHeadlineWordsItem,
			FsHeroSliceDefaultPrimaryCardsItem,
			FsHeroSliceDefaultPrimary,
			FsHeroSliceVariation,
			FsHeroSliceDefault,
			FsRoleSlice,
			FsRoleSliceDefaultPrimaryRowsItem,
			FsRoleSliceDefaultPrimary,
			FsRoleSliceVariation,
			FsRoleSliceDefault,
			FsWhySlice,
			FsWhySliceDefaultPrimaryErasItem,
			FsWhySliceDefaultPrimary,
			FsWhySliceVariation,
			FsWhySliceDefault,
			FsWorkSlice,
			FsWorkSliceDefaultPrimaryProjectsItem,
			FsWorkSliceDefaultPrimaryHighlightsItem,
			FsWorkSliceDefaultPrimary,
			FsWorkSliceVariation,
			FsWorkSliceDefault,
			GallerySlice,
			GallerySliceDefaultPrimaryImagesItem,
			GallerySliceDefaultPrimary,
			GallerySliceVariation,
			GallerySliceDefault,
			HeroSlice,
			HeroSliceDefaultPrimaryHeadlineWordsItem,
			HeroSliceDefaultPrimary,
			HeroSliceVariation,
			HeroSliceDefault,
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
			NarrativeSliceDefault,
			PlaySlice,
			PlaySliceDefaultPrimarySideProjectsItem,
			PlaySliceDefaultPrimary,
			PlaySliceVariation,
			PlaySliceDefault,
			WorkSlice,
			WorkSliceDefaultPrimaryProjectsItem,
			WorkSliceDefaultPrimary,
			WorkSliceVariation,
			WorkSliceDefault
		}
	}
}