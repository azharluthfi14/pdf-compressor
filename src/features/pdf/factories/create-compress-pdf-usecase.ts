import { PdfRepositoryImplementation } from '../infrastructure/pdf-implementation';
import { PdfProcessor } from '../infrastructure/pdf-processor';
import { CompressPdfUsecase } from '../usecases/pdf.usecases';

export function createCompressPdfUsecase() {
  const processor = new PdfProcessor();
  const repository = new PdfRepositoryImplementation(processor);

  return new CompressPdfUsecase(repository);
}
