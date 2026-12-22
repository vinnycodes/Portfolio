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

export type AllDocumentTypes = BookDocument | CurrentInspirationDocument | CurrentNotesDocument | CurrentReadsDocument | GlobalsDocument | HomepageDocument | InspirationGroupDocument | NoteDocument | ProjectDocument | ReadDocument | SideProjectDocument | TimelineEntryDocument;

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
			BookDocument,
			BookDocumentData,
			BookDocumentDataLessonsItem,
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
			GlobalsDocument,
			GlobalsDocumentData,
			HomepageDocument,
			HomepageDocumentData,
			HomepageDocumentDataSlicesSlice,
			InspirationGroupDocument,
			InspirationGroupDocumentData,
			InspirationGroupDocumentDataLinksItem,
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
			TimelineEntryDocument,
			TimelineEntryDocumentData,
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