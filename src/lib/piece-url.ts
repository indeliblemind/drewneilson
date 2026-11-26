// A published node can exist before its article. Keep every link actionable.
export const hasArticle = (piece:{data:{article?:boolean}}) => piece.data.article !== false;
export const pieceUrl = (piece:{id:string;data:{article?:boolean}}) => hasArticle(piece) ? `/pieces/${piece.id}/` : `/?subject=${encodeURIComponent(piece.id)}#connections`;
